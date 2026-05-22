/**
 * UAB Bank — useCountUp Hook
 * Animates numbers from previous value to new value for the results panel
 */

import { useEffect, useRef, useState } from 'react';

export function useCountUp(target: number, duration: number = 800): { value: number; isAnimating: boolean } {
  const [value, setValue] = useState(target);
  const [isAnimating, setIsAnimating] = useState(false);
  const prevTarget = useRef(target);
  const animFrameRef = useRef<number | null>(null);

  useEffect(() => {
    if (prevTarget.current === target) return;
    
    const startValue = prevTarget.current;
    const endValue = target;
    const startTime = performance.now();
    
    setIsAnimating(true);
    prevTarget.current = target;

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(startValue + (endValue - startValue) * eased);
      
      setValue(current);
      
      if (progress < 1) {
        animFrameRef.current = requestAnimationFrame(animate);
      } else {
        setValue(endValue);
        setIsAnimating(false);
      }
    };

    if (animFrameRef.current) {
      cancelAnimationFrame(animFrameRef.current);
    }
    animFrameRef.current = requestAnimationFrame(animate);

    return () => {
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current);
      }
    };
  }, [target, duration]);

  return { value, isAnimating };
}
