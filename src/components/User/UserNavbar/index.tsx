import React from "react";
import { NavLink } from "react-router-dom";
import type { Link } from "../../../types/navbarTypes";
import Switch from "../../switch";

const links: Link[] = [
  {
    name: "Home",
    path: "/",
  },
  {
    name: "About",
    path: "/about",
  },
];

function UserNavbar() {
  return (
   <>
    <div className="mx-auto bg-red-500 flex w-[75%] items-end justify-between">
      <div className="italic text-3xl leading-none">Qala Divari</div>

      <nav className="flex items-center gap-8 text-lg">
        {links.map((link: Link) => (
          <NavLink key={link.path} to={link.path} className="block">
            {link.name}
          </NavLink>
        ))}
      </nav>

      <div className="w-auto ">
       salam
      </div>
    </div>
   </>
  );
}

export default UserNavbar;
