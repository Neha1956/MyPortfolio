//import React from 'react'
import { useState } from "react";
import Navitems from "./Navitems";
function Navbar() {
  const [isOpen, setOpen] = useState(false);

  function toggle() {
    setOpen(!isOpen);
  }

  return (
    <>
      <div className="flex justify-between pl-10 pr-10 text-xl p-4 fixed top-0 left-0  w-full z-50 backdrop-blur shadow shadow-gray-800">
        <div className="border border-cyan-400 rounded-md">
          <h2 className="bg-gradient-to-r from-cyan-400 to-white bg-clip-text text-transparent font-bold text-4xl">
            NK
          </h2>
        </div>

        <div>
          <ul className="hidden md:flex flex-rows gap-6 text-white cursor-pointer">
            <Navitems />
          </ul>

          <div
            className="md:hidden text-white text-2xl cursor-pointer"
            onClick={toggle}
          >
            {isOpen ? (
              <span className="bg-white bg-clip-text text-transparent text-3xl">❌</span>
            ) : (
             <span className="text-4xl">  ≣</span>
            )}
          </div>
        </div>
      </div>
      <div
        className={`md:hidden justify-end text-center ml-auto pr-15 sm:pr-6 w-[45%] sm:w-[25%] w-3/4  p-8 text-white absolute right-0 fixed bg-gray-300/10 rounded-xl transform transition-transform duration-400 ease-in-out z-40
             ${isOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        <ul className="flex flex-col gap-4 text-white text-3xl cursor-pointer mt-2  md:hidden ">
          <Navitems />
        </ul>
      </div>
    </>
  );
}

export default Navbar;
