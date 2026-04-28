import React from "react";
import { NavLink } from "react-router-dom";
import type { Link } from "../../../types/navbarTypes";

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
    <div className="border-b-indigo-200 shadow-lg p-4">
      <div className="w-[75%] flex items-center justify-between">
        <div className="italic text-xl"><NavLink to={"/"}>Qala Divari</NavLink></div>

        <nav className="flex gap-4">
          {links.map((link: Link) => (
            <NavLink key={link.path} to={link.path} className="block">
              {link.name}
            </NavLink>
          ))}
        </nav>

        <div className="">
          <button className="bg-olive-300 hover:bg-olive-700 text-black hover:text-white p-1 transition-colors duration-300">
            <NavLink to={"locations"}>Locations</NavLink>
          </button>
        </div>
      </div>
    </div>
  );
}

export default UserNavbar;
