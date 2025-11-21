import React from "react";
import Home from "./component/Home";
import About from "./component/About";
import Contact from "./component/Contact";
import Services from "./component/Services";
import Navbar from "./component/Navbar";
import Techstack from "./component/Techstack";
import Html from "./component/Html";
import Css from "./component/Css";
import Javscript from "./component/Javscript";
import PageNotFound from "./component/PageNotFound";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Friend from "./component/Friend";

const App = () => {
  return (
    <div>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />

          <Route path="/techstack" element={<Techstack />}>
            <Route path="html" element={<Html />} />
            <Route path="css" element={<Css />} />
            <Route path="javscript" element={<Javscript />} />
          </Route>
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/friend/:id" element={<Friend />} />
          <Route path="*" element={<PageNotFound />} />
        </Routes>
      </BrowserRouter>
    </div>
  );

  
};

export default App;
