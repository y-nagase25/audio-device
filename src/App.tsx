import { useAudioRecorder } from './hooks/useAudioRecorder';
import { AudioVisualizer } from './components/AudioVisualizer';
import './App.css';

function App() {
  const {
    isRecording,
    recordingTime,
    audioBlob,
    devices,
    selectedDeviceId,
    setSelectedDeviceId,
    startRecording,
    stopRecording,
    stream,
  } = useAudioRecorder();

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleDownload = () => {
    if (audioBlob) {
      const url = URL.createObjectURL(audioBlob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `recording-${new Date().toISOString()}.webm`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }
  };

  return (
    <div className="container">
      <h1>Audio Capture & Recorder</h1>
      
      <div className="card">
        <div className="control-group">
          <label htmlFor="device-select">Input Device:</label>
          <select
            id="device-select"
            value={selectedDeviceId}
            onChange={(e) => setSelectedDeviceId(e.target.value)}
            disabled={isRecording}
          >
            {devices.map((device) => (
              <option key={device.deviceId} value={device.deviceId}>
                {device.label}
              </option>
            ))}
          </select>
        </div>

        <div className="visualizer-container">
          <AudioVisualizer stream={stream} />
        </div>

        <div className="timer">
          {formatTime(recordingTime)}
        </div>

        <div className="controls">
          {!isRecording ? (
            <button onClick={startRecording} disabled={!selectedDeviceId}>
              Start Recording
            </button>
          ) : (
            <button onClick={stopRecording} className="stop-btn">
              Stop Recording
            </button>
          )}
        </div>

        {audioBlob && !isRecording && (
          <div className="result-section">
            <h3>Recording Complete</h3>
            <audio controls src={URL.createObjectURL(audioBlob)} />
            <br />
            <button onClick={handleDownload} className="download-btn">
              Download Recording
            </button>
          </div>
        )}
      </div>
      
      <p className="read-the-docs">
        Select a virtual audio device (like BlackHole) to capture system audio.
      </p>
    </div>
  );
}

export default App;
