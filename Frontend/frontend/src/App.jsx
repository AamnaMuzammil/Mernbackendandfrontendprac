import React from "react";
import { Routes, Route } from "react-router-dom";
import CategoryView from "./CategoryView";
import CategoryCreate from "./CategoryCreate";
import Navbar from "./Navbar";

export default function () {
  return (
    <div>
      <Routes>
        <Route path={"/"} element={<CategoryView />} />
        <Route path={"/categorycreate"} element={<CategoryCreate />} />
      </Routes>
    </div>
  );
}
