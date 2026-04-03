"use client";
console.warn = () => {};

import Container from "../Container";
import Logo from "./Logo";
import Search from "./Search";
import UserMenu from "./UserMenu";
import Category from "./Category";
import Home from "./Home";
import AboutUs from "./About";
import { usePathname } from "next/navigation";

interface NavbarProps {}

const Navbar: React.FC<NavbarProps> = () => {
  const pathname = usePathname();
  const isProfilePage = pathname === "/";

  return (
    <div
      className="fixed z-10 w-full top-0 bg-white shadow-sm"
    >
      <div className="py-3 border-b-[1px] ">
        <Container>
          <div className="flex flex-row items-center justify-between ">
            <Logo />
            <Home />
            <AboutUs />
            {isProfilePage && <Category />}
            <Search />
            <UserMenu />
          </div>
        </Container>
      </div>
    </div>
  );
};

export default Navbar;
