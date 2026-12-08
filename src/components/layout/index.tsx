import Footer from "../footer";
import NavBar from "../navbar";
import { ReactNode } from "react";

type LayoutProps = {
  children?: ReactNode;
};

const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="min-h-screen bg-[#f5f4ef] text-stone-900">
      <NavBar />
      <div className="flex justify-center">{children}</div>
      <Footer />
    </div>
  );
};

export default Layout;
