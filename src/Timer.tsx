import { useState, useEffect } from 'react';

const Timer = () => {
  const [isWorking, setIsWorking] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [hourlyRate, setHourlyRate] = useState(0);
  const [rateInput, setRateInput] = useState('');

  useEffect(() => {
    let intervalId: number | undefined;

    if (isWorking) {
      intervalId = setInterval(() => {
        setElapsed((prev) => prev + 1);
      }, 1000);
    }

    return () => {
      if (intervalId) clearInterval(intervalId);
    };
  }, [isWorking]);

  const handleStart = () => {
    const rate = parseFloat(rateInput);
    if (isNaN(rate) || rate <= 0) {
      alert('请输入有效的时薪！');
      return;
    }
    setHourlyRate(rate);
    setIsWorking(true);
  };

  const handleStop = () => {
    setIsWorking(false);
  };

  const handleReset = () => {
    setIsWorking(false);
    setElapsed(0);
    setHourlyRate(0);
    setRateInput('');
  };

  const formatTime = (totalSeconds: number) => {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  };

  const earnings = (elapsed / 3600) * hourlyRate;

  return (
    <div className="container">
      <h1>⏰ 打工赚钱计时器</h1>

      <div className="input-section">
        <label>时薪（元/小时）：</label>
        <input
          type="number"
          value={rateInput}
          onChange={(e) => setRateInput(e.target.value)}
          disabled={isWorking}
          placeholder="请输入时薪"
        />
      </div>

      <div className="display">
        <div className="time">⏱️ {formatTime(elapsed)}</div>
        <div className="earnings">💰 ¥{earnings.toFixed(2)}</div>
      </div>

      <div className="buttons">
        {!isWorking ? (
          <button className="btn start" onClick={handleStart}>
            开始打工
          </button>
        ) : (
          <button className="btn stop" onClick={handleStop}>
            暂停
          </button>
        )}
        <button className="btn reset" onClick={handleReset}>
          重置
        </button>
      </div>
    </div>
  );
};

export default Timer;