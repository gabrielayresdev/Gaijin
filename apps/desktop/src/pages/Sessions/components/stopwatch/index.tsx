import { useEffect, useRef, useState } from "react";
import { Container } from "./styled";

function StopWatch({}) {
  const [elapsed, setElapsed] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [_hasStarted, setHasStarted] = useState(false);

  const startTimeRef = useRef(0);
  const elapsedBeforeStartRef = useRef(0);

  useEffect(() => {
    if (!isRunning) return;

    const intervalId = setInterval(() => {
      setElapsed(
        elapsedBeforeStartRef.current +
          performance.now() -
          startTimeRef.current,
      );
    }, 10);

    return () => clearInterval(intervalId);
  }, [isRunning]);

  const handleStart = () => {
    elapsedBeforeStartRef.current = 0;
    startTimeRef.current = performance.now();
    setElapsed(0);
    setHasStarted(true);
    setIsRunning(true);
  };

  useEffect(() => {
    handleStart();
  }, []);

  //   const handlePauseResume = () => {
  //     if (isRunning) {
  //       const currentElapsed =
  //         elapsedBeforeStartRef.current +
  //         performance.now() -
  //         startTimeRef.current;

  //       elapsedBeforeStartRef.current = currentElapsed;
  //       setElapsed(currentElapsed);
  //       setIsRunning(false);
  //     } else {
  //       startTimeRef.current = performance.now();
  //       setIsRunning(true);
  //     }
  //   };

  //   const handleReset = () => {
  //     setIsRunning(false);
  //     setHasStarted(false);
  //     setElapsed(0);
  //     elapsedBeforeStartRef.current = 0;
  //     startTimeRef.current = 0;
  //   };

  const totalHundredths = Math.floor(elapsed / 10);

  const hours = Math.floor(totalHundredths / 360000);
  const minutes = Math.floor(totalHundredths / 6000) % 60;
  const seconds = Math.floor(totalHundredths / 100) % 60;

  const format = (value: number) => String(value).padStart(2, "0");

  return (
    <Container role="timer" aria-label="Elapsed time">
      {format(hours)}:{format(minutes)}:{format(seconds)}{" "}
    </Container>
  );
}

export default StopWatch;
