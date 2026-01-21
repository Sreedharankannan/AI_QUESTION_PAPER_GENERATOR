import React from "react";
import "./App.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Login from "./pages/Login";
import Home from "./pages/Home";
import Signup from "./pages/Signup";
import Dashboard from './pages/Dashboard';
import QuestionPaper from "./pages/Questionpaper";
import Subjective from "./pages/Subjective";
import Objective from "./pages/Objective";


const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup/>} />
        <Route path="/dashboard" element={<Dashboard/>}/>
        <Route path="/questionpaper" element={<QuestionPaper/>}/>
        <Route path="/subjective" element={<Subjective/>}/>
        <Route path="/objective" element={<Objective/>}/>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
