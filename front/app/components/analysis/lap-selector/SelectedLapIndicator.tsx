"use client";
import { useMousePosition } from "@/app/hooks/useMousePosition";
import { IRLap, IRTiming } from "@/app/schemas/IRLapSchemas";
import React, { useEffect, useRef, useState } from "react";
import { start } from "repl";

type SelectedLapIndicatorProps = {
  is_ref: boolean;
  lap: IRLap | null;
};

const SelectedLapIndicator = ({ is_ref, lap }: SelectedLapIndicatorProps) => {
  const { x } = useMousePosition();
  const [is_dragging, set_is_dragging] = useState<boolean>(false);
  const [initial_offset, set_initial_offset] = useState<number>(0);
  const selector_ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (is_dragging && selector_ref.current) {
      selector_ref.current.style.left = `${x - initial_offset}px`;
    }
  }, [x, is_dragging]);

  useEffect(() => {
    const disable_dragging = () => {
      set_is_dragging(false);
    };

    window.addEventListener("mouseup", disable_dragging);

    return () => window.removeEventListener("mouseup", disable_dragging);
  }, []);
  return (
    <div
      ref={selector_ref}
      onMouseDown={() => {
        set_is_dragging(true);
        set_initial_offset(
          selector_ref.current ? x - selector_ref.current?.offsetLeft : 0,
        );
      }}
      className={`fixed rounded-full ${is_ref ? "bg-accent" : "bg-primary"} p-4`}
    >
      {is_ref && "Ref."}
      <span className="font-extrabold">{lap && lap.lap_number}</span>
      {IRTiming.print_IRTiming(lap && lap.laptime)}
    </div>
  );
};

export default SelectedLapIndicator;
