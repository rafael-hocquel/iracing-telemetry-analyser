import React, { ReactNode } from "react";

type RoundedLogoProps = {
  children: ReactNode;
  bgColor: string;
  fgColor: string;
};

const RoundedLogo = ({ ...props }: RoundedLogoProps) => {
  return (
    <div
      className="p-6 rounded-full flex flex-col justify-center items-center size-fit"
      style={{ backgroundColor: props.bgColor, color: props.fgColor }}
    >
      {props.children}
    </div>
  );
};

export default RoundedLogo;
