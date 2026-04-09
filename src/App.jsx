import React from "react";
import "./index.css";
import "./responsive.css";
import Home from "./component/Home";
import { Route, Routes } from "react-router-dom";
import Repo from "./component/Repo";

const App = () => {
  return (
    <div className="main-div">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/repo/:username" element={<Repo />} />
      </Routes>
    </div>
  );
};

export default App;
