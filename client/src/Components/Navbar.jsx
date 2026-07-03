import React, { useState } from "react";
import { assets } from "../assets/assets";
import { useNavigate } from "react-router-dom";
import { HiMenu, HiX } from "react-icons/hi";
import StartProjectBtn from "./StartProjectBtn";

export default function Navbar() {
  const navigate = useNavigate();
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

  const close =()=>{
    setMenuOpen(false);
  }
  const goTo = (path) => {
    navigate(path);
    setMenuOpen(false);
  };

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
              className="px-3 py-2 cursor-pointer hover:text-[#C48E2A]"
            >
              {item.name}
            </li>
          ))}
        </ul>

        <StartProjectBtn nav="contact" content="Start Project"  />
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
          {menuOpen ? (
            <HiX size={30} />
          ) : (
            <HiMenu size={30} />
          )}
        </button>
      </div>
      {/* Mobile Menu */}
      {menuOpen && (
        <div className="xl:hidden mt-4 border-t pt-4">
          <ul className="flex flex-col gap-3 font-medium">
            {menuItems.map((item) => (
              <li
                key={item.name}
                onClick={() => goTo(item.path)}
                className="cursor-pointer hover:text-[#C48E2A]"
              >
                {item.name}
              </li>
            ))}
          </ul>

          <div className="mt-5 flex" onClick={close}>
           <StartProjectBtn nav="contact" content="Start Project" />
          </div>
        </div>
      )}
    </nav>
  );
}