import React, { useState } from "react";
import { assets } from "../assets/assets";
import { useNavigate, useLocation } from "react-router-dom";
import { HiMenu, HiX } from "react-icons/hi";
import StartProjectBtn from "./StartProjectBtn";

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const menuItems = [
    { name: "Home", path: "/" },
    { name: "Client", path: "/clients" },
    { name: "Services", path: "/services" },
    { name: "Case Studies", path: "/case_studies" },
    { name: "About", path: "/about" },
    { name: "Blog", path: "/blog" },
    { name: "Contact", path: "/contact" },
  ];

  const close = () => {
    setMenuOpen(false);
  };
  const goTo = (path) => {
    navigate(path);
    setMenuOpen(false);
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="w-[90%] xl:w-[80%] mx-auto mt-8 border border-black/25 rounded-2xl px-4 py-3 z-50 bg-white">
      {/* Desktop Navbar */}
      <div className="hidden xl:flex justify-between items-center">
        <img
          src={assets.logo}
          alt=""
          width={150}
          className="cursor-pointer"
          onClick={() => navigate("/")}
        />

        <ul className="flex gap-2 font-medium">
          {menuItems.map((item) => (
            <li
              key={item.name}
              onClick={() => navigate(item.path)}
              className={`relative px-3 cursor-pointer hover:text-[#C48E2A] after:content-[''] after:absolute after:left-3 after:right-3 after:-bottom-0.5 after:h-0.5 after:bg-[#C48E2A] after:scale-x-0 after:transition-transform after:duration-200 hover:after:scale-x-100 ${
                isActive(item.path)
                  ? "text-[#C48E2A] after:scale-x-100"
                  : ""
              }`}
            >
              {item.name}
            </li>
          ))}
        </ul>

        <StartProjectBtn nav="contact" content="Start Project" />
      </div>

      {/* Mobile Navbar */}
      <div className="flex xl:hidden justify-between items-center">
        <img
          src={assets.logo}
          alt=""
          width={130}
          className="cursor-pointer"
          onClick={() => navigate("/")}
        />
        <button onClick={() => setMenuOpen(!menuOpen)}>
          <span
            className={`inline-block transition-transform duration-300 ${
              menuOpen ? "rotate-90" : "rotate-0"
            }`}
          >
            {menuOpen ? <HiX size={30} /> : <HiMenu size={30} />}
          </span>
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`xl:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          menuOpen ? "max-h-125 opacity-100 mt-4 pt-4 border-t" : "max-h-0 opacity-0 mt-0 pt-0 border-t-0"
        }`}
      >
        <ul className="flex flex-col gap-3 font-medium">
          {menuItems.map((item, index) => (
            <li
              key={item.name}
              onClick={() => goTo(item.path)}
              style={{
                transitionDelay: menuOpen ? `${index * 40}ms` : "0ms",
              }}
              className={`cursor-pointer hover:text-[#C48E2A] w-fit transition-all duration-300 ease-out ${
                menuOpen
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 -translate-y-2"
              } ${
                isActive(item.path)
                  ? "text-[#C48E2A] underline underline-offset-4"
                  : ""
              }`}
            >
              {item.name}
            </li>
          ))}
        </ul>

        <div className="mt-5 flex" onClick={close}>
          <StartProjectBtn nav="contact" content="Start Project" />
        </div>
      </div>
    </nav>
  );
}