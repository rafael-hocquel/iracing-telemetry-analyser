import React, { ReactNode } from "react";

type RoundedLogoProps = {
  children: ReactNode;
  bg_color: string;
  fg_color: string;
};

const RoundedLogo = ({ ...props }: RoundedLogoProps) => {
  return (
    <div
      className="p-6 rounded-full flex flex-col justify-center items-center size-fit"
      style={{ backgroundColor: props.bg_color, color: props.fg_color }}
    >
      {props.children}
    </div>
  );
};

export default RoundedLogo;
