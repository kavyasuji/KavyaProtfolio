import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import "./App.css";

import Home from "./pages/Home";
import About from "./pages/About";
import Experience from "./pages/Experience";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";

function App() {
    return (
        <BrowserRouter>

            <nav className="navbar">
                <div className="nav-container">

                    <Link to="/" className="logo">
                        KAVYA
                    </Link>

                    <div className="nav-links">
                        <Link to="/about">About</Link>
                        <Link to="/experience">Experience</Link>
                        <Link to="/projects">Projects</Link>
                        <Link to="/contact">Contact</Link>
                    </div>

                </div>
            </nav>

            <main>
                <Routes>

                    <Route path="/" element={<Home />} />

                    <Route path="/about" element={<About />} />

                    <Route
                        path="/experience"
                        element={<Experience />}
                    />

                    <Route
                        path="/projects"
                        element={<Projects />}
                    />

                    <Route
                        path="/contact"
                        element={<Contact />}
                    />

                </Routes>
            </main>

            <footer className="footer">
                <p>© 2026 Kavya Sujith</p>
            </footer>

        </BrowserRouter>
    );
}

export default App;