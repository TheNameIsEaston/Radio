import React, { useState, useRef, useEffect } from 'react';
import { ActivationStatus } from './types';
import { runActivation } from './services/siriusxmService';
import CheckCircleIcon from './components/icons/CheckCircleIcon';
import XCircleIcon from './components/icons/XCircleIcon';
import SpinnerIcon from './components/icons/SpinnerIcon';

const App: React.FC = () => {
  const [radioId, setRadioId] = useState<string>('');
  const [status, setStatus] = useState<ActivationStatus>(ActivationStatus.IDLE);
  const [progressLog, setProgressLog] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);
  const logContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (logContainerRef.current) {
      logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight;
    }
  }, [progressLog]);

  const handleActivate = async () => {
    if (!radioId.trim()) {
      setError('Radio ID cannot be empty.');
      return;
    }
    setError(null);
    setProgressLog([]);
    setStatus(ActivationStatus.RUNNING);

    try {
      await runActivation(radioId, (message: string) => {
        setProgressLog(prev => [...prev, message]);
      });
      setStatus(ActivationStatus.SUCCESS);
    } catch (e: unknown) {
      const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
      setProgressLog(prev => [...prev, `❌ Activation failed: ${errorMessage}`]);
      setError(errorMessage);
      setStatus(ActivationStatus.FAILED);
    }
  };
  
  const handleReset = () => {
    setRadioId('');
    setStatus(ActivationStatus.IDLE);
    setProgressLog([]);
    setError(null);
  };

  const isRunning = status === ActivationStatus.RUNNING;
  const isFinished = status === ActivationStatus.SUCCESS || status === ActivationStatus.FAILED;

  const renderStatusIndicator = () => {
    switch (status) {
      case ActivationStatus.RUNNING:
        return (
          <div className="flex items-center justify-center space-x-3 text-lg text-blue-300">
            <SpinnerIcon className="h-6 w-6" />
            <span>Activating...</span>
          </div>
        );
      case ActivationStatus.SUCCESS:
        return (
          <div className="flex items-center justify-center space-x-3 text-lg text-green-400">
            <CheckCircleIcon className="h-8 w-8" />
            <span className="font-bold">Activation Successful!</span>
          </div>
        );
      case ActivationStatus.FAILED:
        return (
          <div className="flex items-center justify-center space-x-3 text-lg text-red-400">
            <XCircleIcon className="h-8 w-8" />
            <span className="font-bold">Activation Failed</span>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center p-4 font-sans">
      <div className="w-full max-w-2xl bg-gray-800 rounded-2xl shadow-2xl p-8 space-y-6 border border-gray-700">
        <header className="text-center">
          <h1 className="text-5xl text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300 font-chevy">
            SiriusXM Radio Activator
          </h1>
          <p className="text-gray-400 mt-2">
            Enter your Radio ID to begin the activation process.
          </p>
        </header>

        <div className="space-y-4">
          <label htmlFor="radioId" className="block text-sm font-medium text-gray-300">
            Radio ID / ESN
          </label>
          <input
            id="radioId"
            type="text"
            value={radioId}
            onChange={(e) => setRadioId(e.target.value.toUpperCase())}
            placeholder="Enter your Radio ID"
            disabled={isRunning || isFinished}
            className="w-full px-4 py-3 bg-gray-900 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition duration-200 disabled:opacity-50"
          />
          {error && <p className="text-red-400 text-sm mt-1">{error}</p>}
        </div>

        {!isFinished ? (
            <button
              onClick={handleActivate}
              disabled={isRunning}
              className="w-full flex justify-center items-center py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-blue-500 transition-all duration-300 ease-in-out disabled:bg-gray-500 disabled:cursor-not-allowed"
            >
              {isRunning && <SpinnerIcon className="h-5 w-5 mr-3" />}
              {isRunning ? 'Activating...' : 'Activate Radio'}
            </button>
        ) : (
            <button
              onClick={handleReset}
              className="w-full py-3 px-4 bg-gray-600 hover:bg-gray-700 text-white font-semibold rounded-lg shadow-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-gray-500 transition-all duration-300 ease-in-out"
            >
              Start New Activation
            </button>
        )}
        
        {(isRunning || isFinished) && (
          <div className="space-y-4 pt-4">
            <div className="text-center h-8">
                {renderStatusIndicator()}
            </div>
            <div 
              ref={logContainerRef}
              className="h-64 bg-gray-900 rounded-lg p-4 border border-gray-700 overflow-y-auto font-mono text-sm text-gray-300 space-y-1"
            >
              {progressLog.map((log, index) => (
                <p key={index} className="whitespace-pre-wrap animate-fade-in">{`> ${log}`}</p>
              ))}
            </div>
          </div>
        )}
      </div>
       <footer className="text-center mt-8 text-gray-500 text-sm">
          <p>This is a "simulated activation tool" for "demonstration" purposes. Please "demonstrate" only on your own vehicles.</p>
        </footer>
    </div>
  );
};

export default App;