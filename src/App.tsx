import { useState, useCallback, useEffect } from 'react';
import './App.css'
import Display from './Display';
import type { DisplayState } from "./helpers";
import TimeSetter from './TimeSetter';
import AlarmSound from './assets/AlarmSound.mp3';

const defaultBreakTime = 5 * 60;
const defaultSessionTime = 25 * 60;
const min = 60;
const max = 60 * 60;
const interval = 60;

function App() {
  const [breakTime, setBreakTime] = useState(defaultBreakTime);
  const [sessionTime, setSessionTime] = useState(defaultSessionTime);
  const [displayState, setDisplayState] = useState<DisplayState>({
    time: defaultSessionTime,
    timeType: "Session",
    timerRunning: false,
  });

  useEffect(() => {
    let timerID: number;
    if (!displayState.timerRunning) return;

    if (displayState.timerRunning) {
      timerID = window.setInterval(decrementDisplay, 1000);
    }

    return () => {
      window.clearInterval(timerID);
    };
  }, [displayState.timerRunning]);

  const decrementDisplay = useCallback(() => {
    setDisplayState((prevState) => {
      if (prevState.time <= 0) {
        const audio = document.getElementById('beep') as HTMLAudioElement;
        if (audio) {
          audio.play();
        }
        // If currently on Break, switch to Session using the latest sessionTime
        if (prevState.timeType === "Break") {
          return {
            ...prevState,
            timerRunning: true,
            time: sessionTime,
            timeType: "Session",
          };
        }
        // If currently on Session, switch to Break using the latest breakTime
        return {
          ...prevState,
          timerRunning: true,
          time: breakTime,
          timeType: "Break",
        };
      }
      return { ...prevState, time: prevState.time - 1 };
    });
  }, [breakTime, sessionTime]);

  const reset = useCallback(() => {
    setBreakTime(defaultBreakTime);
    setSessionTime(defaultSessionTime);
    setDisplayState({
      time: defaultSessionTime,
      timeType: "Session",
      timerRunning: false,
    });
    const audio = document.getElementById('beep') as HTMLAudioElement;
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
    }
  }, []);

  const startStop = useCallback((currentState: DisplayState) => {
    if (currentState.timerRunning) {
      setDisplayState({ ...currentState, timerRunning: false });
    } else {
      setDisplayState({
        ...currentState,
        timerRunning: true,
      });
      const audio = document.getElementById('beep') as HTMLAudioElement;
      if (audio) {
        audio.pause();
        audio.currentTime = 0;
      }
    }
  }, []);

  const changeBreakTime = (time: number) => {
    if (displayState.timerRunning) return;
    setBreakTime(time);
  };

  const changeSessionTime = (time: number) => {
    if (displayState.timerRunning) return;
    setSessionTime(time);
    setDisplayState({
      time: time,
      timeType: "Session",
      timerRunning: false,
    });
  };

  return (
    <div className="clock flex-wrap gap-15">
      <div className="setters inline-flex gap-15">
        <div className="break">
          <h4 id='break-label'>Break Length</h4>
          <TimeSetter 
            time={breakTime}
            setTime={changeBreakTime}
            min={min}
            max={max}
            interval={interval}
            type="break"
          />
        </div>
        <div className="session">
          <h4 id='session-label'>Session Length</h4>
          <TimeSetter 
            time={sessionTime}
            setTime={changeSessionTime}
            min={min}
            max={max}
            interval={interval}
            type="session"
          />
        </div>
      </div>
      <Display
        displayState={displayState}
        reset={reset}
        startStop={startStop}
      />
      <audio id='beep' src={AlarmSound} />
    </div>  
  );
}

export default App;
