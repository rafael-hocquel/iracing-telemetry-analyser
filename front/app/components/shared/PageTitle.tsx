import { ReactNode } from "react";

type PageTitleProps = {
  children: ReactNode;
};

const PageTitle = ({ ...props }: PageTitleProps) => {
  return <h1 className="font-extrabold text-3xl">{props.children}</h1>;
};

export default PageTitle;
