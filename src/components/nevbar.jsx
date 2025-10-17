import React from "react";
import {Terminal} from "lucide-react";
import { Link } from "react-router-dom";
import './nevbar.css';
import path from "path";
export default function Topbar(){
    const topics = [
        { name: "Home", path: "/"},
        { name: "Dashboard", path: "/dashboard"},
        { name: "Login", path : "/login"},
        { name: "SignUp", path: "/signup"}
    ]
    return(
        <nav className="navbar">
            <h1 className="logo">
                <Terminal className="terminal-icon"/>
                CLI AI Agent</h1>
            <ul className="list">
                {topics.map((topic, index) =>(
                    <li key={index} className="nav-item">
                        <Link to={topic.path} className="nav-link">{topic.name}</Link>
                    </li>
                ))}
            </ul>
        </nav>
    );
};
