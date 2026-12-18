
import { Link, NavLink } from "react-router-dom";

function Navbar() {
    return (
        <nav className="eleve-navbar">

            <div className="eleve-nav-container">

                <Link to="/" className="eleve-brand">
                    <span className="eleve-brand-icon">É</span>

                    <span className="eleve-brand-text">
                        <strong>ÉLÉVÉ</strong>
                        <small>FINE DINING</small>
                    </span>
                </Link>

                <div className="eleve-nav-links">
                    <NavLink to="/" end>Home</NavLink>
                    <NavLink to="/about">About</NavLink>
                    <NavLink to="/menu">Menu</NavLink>
                    <NavLink to="/gallery">Gallery</NavLink>
                    <NavLink to="/contact">Contact</NavLink>
                </div>

                <Link to="/contact" className="eleve-reserve-btn">
                    RESERVE A TABLE <span>↗</span>
                </Link>

            </div>

        </nav>
    );
}

export default Navbar;
