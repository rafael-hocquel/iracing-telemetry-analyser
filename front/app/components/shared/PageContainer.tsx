import { ReactNode } from "react";

type PageContainerProps = {
  children: ReactNode;
  gap?: number;
};

const PageContainer = ({ children, gap }: PageContainerProps) => {
  return (
    <div
      className={`w-screen flex flex-col h-screen p-10`}
      style={{
        gap,
      }}
    >
      {children}
    </div>
  );
};

export default PageContainer;
