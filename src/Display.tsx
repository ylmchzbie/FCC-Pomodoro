import { FaPause, FaPlay, FaUndo } from 'react-icons/fa';
import { formatTime, type DisplayState } from './helpers';

interface DisplayProps {
    displayState: DisplayState;
    reset: () => void;
    startStop: (displayState: DisplayState) => void;
    }

const Display: React.FC<DisplayProps> = ({
    displayState,
    reset,
    startStop,
}) => {
  return (
  <div className='display max-w-sm rounded overflow-hidden shadow-lg bg-slate-900 text-white p-6 flex flex-col items-center justify-center gap-0'>
    <h2 id="timer-label" className='text-3xl'>{displayState.timeType}</h2>
    <span
      className={`font-mono ${displayState.timerRunning ? "animate-pulse" : ""}`}
      id='time-left'
      style={{
        color: `${displayState.timerRunning ? "red" : "white"}`,
        fontSize: "6rem"
      }}
    >
      {formatTime(displayState.time)}
    </span>
    <div className='flex justify-center items-center gap-4 mt-4'>
      <button id="start_stop" className='rounded-md bg-slate-800 p-2.5 border border-transparent text-center text-sm text-white transition-all shadow-sm hover:shadow-lg focus:bg-slate-700 focus:shadow-none active:bg-slate-700 hover:bg-slate-700 active:shadow-none disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none' onClick={() => startStop(displayState)}>
        {displayState.timerRunning ? <FaPause className="size-6" /> : <FaPlay className="size-6" /> }
      </button>
      <button id="reset" className='rounded-md bg-slate-800 p-2.5 border border-transparent text-center text-sm text-white transition-all shadow-sm hover:shadow-lg focus:bg-slate-700 focus:shadow-none active:bg-slate-700 hover:bg-slate-700 active:shadow-none disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none' onClick={reset}>
        <FaUndo className="size-6" />
      </button>
    </div>
  </div>
  )
}

export default Display
