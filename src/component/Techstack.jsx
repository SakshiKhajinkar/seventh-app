import React from "react";
import { Link, Outlet } from "react-router-dom";

const Techstack = () => {
  return (
    <div className="mx-20 my-10 flex gap-10">
      <ul className="text-2xl">
        <li className="mb-5">
          <Link to="html">Html</Link>
        </li>
        <li className="mb-5">
          <Link to="css">Css</Link>
        </li>
        <li className="mb-5">
          <Link to="javscript">Javscript</Link>
        
        </li>
      </ul>
      <Outlet />
    </div>
  );
};

export default Techstack;
