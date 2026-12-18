
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// Pages
import Home from "./pages/Home";
import About from "./pages/About";
import Menu from "./pages/Menu";
import Gallery from "./pages/Gallery";
import Contact from "./pages/Contact";

// Global CSS
import "./App.css";

// Component CSS
import "./components/Navbar.css";
import "./components/Footer.css";

// Pages CSS
import "./pages/Home.css";
import "./pages/About.css";
import "./pages/Menu.css";
import "./pages/Gallery.css";
import "./pages/Contact.css";


function App() {

    return (
        <BrowserRouter>

            <div className="eleve-website">

                <Navbar />

                <main>

                    <Routes>

                        <Route path="/" element={<Home />} />

                        <Route path="/about" element={<About />} />

                        <Route path="/menu" element={<Menu />} />

                        <Route path="/gallery" element={<Gallery />} />

                        <Route path="/contact" element={<Contact />} />

                        <Route
                            path="*"
                            element={
                                <section className="eleve-coming-soon">
                                    <span>ÉLÉVÉ — FINE DINING</span>
                                    <h1>Page Not Found</h1>
                                    <p>The page you are looking for does not exist.</p>
                                </section>
                            }
                        />

                    </Routes>

                </main>

                <Footer />

            </div>

        </BrowserRouter>
    );
}

export default App;
