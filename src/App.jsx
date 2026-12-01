import { useState } from 'react';
import StartScreen from './components/StartScreen.jsx';
import SeriesView from './components/SeriesView.jsx';
import ResultView from './components/ResultView.jsx';
import { SZONDI_SERIES, SERIES_COUNT } from './data/szondiSeries.js';
import { calculateProfile } from './logic/calculateProfile.js';
import { interpretProfile } from './logic/interpretProfile.js';
import {
  buildResult,
  saveResult,
  loadAllResults,
} from './storage/resultsStorage.js';

export default function App() {
  const [stage, setStage] = useState('start'); // 'start' | 'test' | 'result'
  const [currentIndex, setCurrentIndex] = useState(0);
  const [responses, setResponses] = useState([]);
  const [result, setResult] = useState(null);

  const handleStart = () => {
    setCurrentIndex(0);
    setResponses([]);
    setResult(null);
    setStage('test');
  };

  const handleSeriesComplete = (response) => {
    const updated = [...responses, response];
    setResponses(updated);

    if (currentIndex + 1 < SERIES_COUNT) {
      setCurrentIndex(currentIndex + 1);
    } else {
      const profile = calculateProfile(updated, SZONDI_SERIES);
      const interpretation = interpretProfile(profile);
      const saved = buildResult({ profile, interpretation, responses: updated });
      saveResult(saved);
      setResult({ profile, interpretation });
      setStage('result');
    }
  };

  const handleRestart = () => {
    setStage('start');
  };

  return (
    <div className="app">
      {stage === 'start' && (
        <StartScreen
          onStart={handleStart}
          historyCount={loadAllResults().length}
        />
      )}
      {stage === 'test' && (
        <SeriesView
          key={currentIndex}
          series={SZONDI_SERIES[currentIndex]}
          seriesIndex={currentIndex}
          total={SERIES_COUNT}
          onComplete={handleSeriesComplete}
        />
      )}
      {stage === 'result' && result && (
        <ResultView
          profile={result.profile}
          interpretation={result.interpretation}
          onRestart={handleRestart}
        />
      )}
    </div>
  );
}