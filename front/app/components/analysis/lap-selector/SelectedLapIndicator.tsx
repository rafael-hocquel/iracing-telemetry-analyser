"use client";
import { useMousePosition } from "@/app/hooks/useMousePosition";
import { IRLap, IRTiming } from "@/app/schemas/IRLapSchemas";
import React, { useRef, useState } from "react";
import { start } from "repl";

type SelectedLapIndicatorProps = {
  is_ref: boolean;
  lap: IRLap | null;
};

const SelectedLapIndicator = ({ is_ref, lap }: SelectedLapIndicatorProps) => {
  const { x, y } = useMousePosition();
  const [is_dragging, set_is_dragging] = useState<Boolean>(false);
  let start_x = useRef(0);
  return (
    <div
      onMouseDown={() => {
        set_is_dragging(true);
        start_x.current = x;
      }}
      onMouseUp={() => {
        set_is_dragging(false);
      }}
      style={{
        transform: is_dragging
          ? `translate(${x - start_x.current}px, 0px)`
          : "",
      }}
      className={`rounded-full ${is_ref ? "bg-accent" : "bg-primary"} p-4`}
    >
      {is_ref && "Ref."}
      <span className="font-extrabold">{lap && lap.lap_number}</span>
      {IRTiming.print_IRTiming(lap && lap.laptime)}
    </div>
  );
};

export default SelectedLapIndicator;
