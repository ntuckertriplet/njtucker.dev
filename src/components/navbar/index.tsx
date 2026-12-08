import Link from "next/link";
import NavLink from "../nav-link";

const NavBar = () => {
  return (
    <nav className="relative z-20 w-full border-b border-stone-200/80 bg-[#f5f4ef]/95">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6">
        <Link
          href="/"
          className="py-5 text-sm font-black uppercase tracking-[0.16em] text-stone-950"
        >
          NT
        </Link>
        <div id="navbar-sticky">
          <ul className="flex items-center gap-1 text-sm font-semibold text-stone-600">
            <NavLink title="Home" href="/" />
            <NavLink title="Resume" href="/resume" />
            <NavLink title="Blog" href="/blog" />
            <NavLink
              title="Bike Visualizer"
              href="/bike-viz"
              className="hidden sm:block"
            />
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
