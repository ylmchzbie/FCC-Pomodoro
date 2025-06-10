import React from 'react'
import { FaArrowDown, FaArrowUp } from 'react-icons/fa';

interface TimeSetterProps {
    time: number;
    setTime: (time: number) => void;
    min: number;
    max: number;
    interval: number;
type: "break" | "session";
}

const TimeSetter: React.FC<TimeSetterProps> = ({
    time,
    setTime,
    min,
    max,
    interval,
    type,
}) => {
  return (
    <div className='gap-4 flex items-center justify-center'>
      <button className="rounded-md border border-transparent p-2.5 text-center text-sm transition-all text-slate-600 hover:bg-slate-100 focus:bg-slate-100 active:bg-slate-100 disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none" onClick={() => (time > min ? setTime(time-interval) : null)}
        id={`${type}-decrement`}>
          <FaArrowDown className="size-6" />
        </button>

      <span className='text-base font-mono' style={{fontSize: "3rem"}} id={`${type}-length`}>{time / interval}</span>

      <button className="rounded-md border border-transparent p-2.5 text-center text-sm transition-all text-slate-600 hover:bg-slate-100 focus:bg-slate-100 active:bg-slate-100 disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none" onClick={() => (time < max ? setTime(time+interval) : null)}
        id={`${type}-increment`}>
          <FaArrowUp className="size-6" />
        </button>
    </div>
  )
}

export default TimeSetter;
