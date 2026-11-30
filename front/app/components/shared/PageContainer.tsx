import { ReactNode } from "react";

type PageContainerProps = {
  children: ReactNode;
};

const PageContainer = ({ ...props }: PageContainerProps) => {
  return (
    <div className="w-full flex flex-col h-screen p-10">{props.children}</div>
  );
};

export default PageContainer;
