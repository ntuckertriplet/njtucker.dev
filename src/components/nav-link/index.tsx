import Link from "next/link";

type NavLinkProps = {
  title: string;
  href: string;
  className?: string;
};

const NavLink = ({ title, href, className = "" }: NavLinkProps) => {
  return (
    <li className={className}>
      <Link
        href={href}
        className="block rounded-full px-3 py-2 transition hover:bg-white hover:text-stone-950"
      >
        {title}
      </Link>
    </li>
  );
};

export default NavLink;
