// This code snippet comes from https://towardsdev.com/usemouseposition-hook-in-react-a5784bb90ca5?sk=4957c7ac5ce6b55469aed39240f40388

import { useEffect, useState } from "react";

export const useMousePosition = () => {
  const [position, set_mouse_position] = useState<{ x: number; y: number }>({
    x: 0,
    y: 0,
  });

  useEffect(() => {
    const updatePosition = (event: MouseEvent) => {
      set_mouse_position({ x: event.clientX, y: event.clientY });
    };

    window.addEventListener("mousemove", updatePosition);

    return () => {
      window.removeEventListener("mousemove", updatePosition);
    };
  }, []);
  return position;
};
