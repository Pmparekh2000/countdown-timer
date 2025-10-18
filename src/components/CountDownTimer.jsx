import React, { useEffect, useRef, useState } from 'react'
import { HOURS, MINUTES, SECONDS } from '../utils/constants';

const CountDownTimer = () => {

    const [isRunning, setIsRunning] = useState(false);
    const timerRef = useRef(null);

    const [time, setTime] = useState({
        [HOURS]: "",
        [MINUTES]: "",
        [SECONDS]: ""
    });

    useEffect(() => {

        return () => {
            timerRef.current = null;
        };

    }, []);

    const handleChange = (e, type) => {
        // If the value is a number inside a string then convert it to a number with the base 10
        // else give output as 0
        const value = parseInt(e.target.value, 10) || 0;
        // If the value is lesser then 0 then return
        if (value < 0) return;
        const copyTime = {...time};
        copyTime[type] = value;
        copyTime.minutes += Math.floor(copyTime.seconds / 60);
        copyTime.seconds = copyTime.seconds % 60;
        copyTime.hours += Math.floor(copyTime.minutes / 60);
        copyTime.minutes = copyTime.minutes % 60;
        setTime(copyTime);
    };

    const handleStart = (e) => {
        if (
            time.hours.length === 0 &&
            time.minutes.length === 0 &&
            time.seconds.length === 0
        ) {
            return;
        }
        setIsRunning(!isRunning);
    };

    const handleReset = (e) => {
        clearInterval(timerRef.current);
        setIsRunning(false);
        setTime({hours: "", minutes: "", seconds: ""});
    };

    useEffect(() => {
        if (isRunning) {
            timerRef.current = setInterval(() => {
                setTime((prevTime) => {
                    const copyPrevTime = { ...prevTime };
                    copyPrevTime.seconds--;
                    if (copyPrevTime.seconds < 0) {
                        copyPrevTime.minutes--
                        copyPrevTime.seconds = 59;
                        if (copyPrevTime.minutes < 0) {
                            copyPrevTime.hours--;
                            copyPrevTime.minutes = 59;
                            if (copyPrevTime.hours < 0) {
                                // Timer is up
                                // Clear the interval
                                clearInterval(timerRef.current);
                                // re-set everything to initial state
                                return {hours: "", minutes: "", seconds: ""};
                            }
                        }
                    }
                    return copyPrevTime;
                })
            }, 1000);
        } else {
            clearInterval(timerRef.current);
        }

        return () => {
            clearInterval(timerRef.current);
        };

    }, [isRunning]);

  return (
    <div className='countdown-container'>
        <div className='input-container'>
            <input
                disabled={isRunning}
                type='text'
                placeholder='HH'
                value={time["hours"]}
                onChange={(e) => handleChange(e, HOURS)}
            /> :
            <input
                disabled={isRunning}
                type='text'
                placeholder='MM'
                value={time["minutes"]}
                onChange={(e) => handleChange(e, MINUTES)}
            /> :
            <input
                disabled={isRunning}
                type='text'  
                placeholder='SS' 
                value={time["seconds"]}
                onChange={(e) => handleChange(e, SECONDS)}
            />
        </div>
        <div className='button-container'>
            <button onClick={handleStart}>
                {isRunning ? "Pause" : "Start"}
            </button>
            <button onClick={handleReset}>
                Reset
            </button>
        </div>
    </div>
  )
}

export default CountDownTimer