import { useEffect, useRef } from 'react';

/**
 * Automatically scrolls a container to the bottom when the dependency changes.
 * @param {any} dependency - The value that triggers the scroll (usually the logs array or history)
 * @returns {RefObject} - Attach this ref to the empty div at the bottom of your container
 */
export const useScrollToBottom = (dependency) => {
  const bottomRef = useRef(null);

  useEffect(() => {
    if (bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [dependency]);

  return bottomRef;
};