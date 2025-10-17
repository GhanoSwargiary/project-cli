import React from "react";
import "./App.css";
import {BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Topbar from "./components/nevbar";
import Dasboardpage from "./pages/Dasboard";
import HomePage from "./pages/Home";
import LoginPage from "./pages/Login";
import SignUpage from "./pages/Signup";
const App=()=>{

    return(
        <Router>
            <Topbar />
            <div style={{padding:"20px"}}>
                <Routes>
                    <Route path="/" element={<HomePage/>}/>
                    <Route path="/dashboard" element={<Dasboardpage/>}/>
                    <Route path="/login" element={<LoginPage/>}/>
                    <Route path="/signup" element={<SignUpage/>}/>
                </Routes>
            </div>
        </Router>
    )
}
export default App;