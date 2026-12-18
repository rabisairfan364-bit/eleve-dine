
import { Link } from "react-router-dom";

function Footer() {

    return (
        <footer className="eleve-footer">

            <div className="eleve-footer-main">

                {/* BRAND */}
                <div className="eleve-footer-brand">

                    <Link to="/" className="footer-logo">
                        <span>É</span>
                        <strong>ÉLÉVÉ</strong>
                    </Link>

                    <p className="footer-tagline">
                        FINE DINING & SIGNATURE CUISINE
                    </p>

                    <p className="footer-description">
                        An unforgettable dining experience where
                        exceptional flavours meet timeless elegance.
                        Crafted with passion, served with love.
                    </p>

                    <div className="footer-socials">
                        <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">IG</a>
                        <a href="https://www.facebook.com/" target="_blank" rel="noreferrer">FB</a>
                        <a href="https://www.pinterest.com/" target="_blank" rel="noreferrer">PI</a>
                    </div>

                </div>

                {/* QUICK LINKS */}
                <div className="eleve-footer-links">

                    <h3>EXPLORE</h3>

                    <Link to="/">Home</Link>
                    <Link to="/about">Our Story</Link>
                    <Link to="/menu">Our Menu</Link>
                    <Link to="/gallery">Gallery</Link>
                    <Link to="/contact">Contact Us</Link>

                </div>

                {/* OPENING HOURS */}
                <div className="eleve-footer-hours">

                    <h3>OPENING HOURS</h3>

                    <div className="footer-hour-row">
                        <span>Monday - Friday</span>
                        <span>12 PM - 11 PM</span>
                    </div>

                    <div className="footer-hour-row">
                        <span>Saturday</span>
                        <span>12 PM - 12 AM</span>
                    </div>

                    <div className="footer-hour-row">
                        <span>Sunday</span>
                        <span>1 PM - 11 PM</span>
                    </div>

                    <p className="footer-hours-note">
                        * Hours shown are sample restaurant timings.
                    </p>

                </div>

                {/* CONTACT */}
                <div className="eleve-footer-contact">

                    <h3>GET IN TOUCH</h3>

                    <p>
                        <span>ADDRESS</span>
                        Your Restaurant Address
                    </p>

                    <p>
                        <span>EMAIL</span>
                        hello@eleve.com
                    </p>

                    <p>
                        <span>PHONE</span>
                        +92 300 1234567
                    </p>

                    <Link to="/contact" className="footer-contact-link">
                        MAKE A RESERVATION ↗
                    </Link>

                </div>

            </div>

            {/* FOOTER BOTTOM */}
            <div className="eleve-footer-bottom">

                <p>© 2026 ÉLÉVÉ FINE DINING. ALL RIGHTS RESERVED.</p>

                <p>CRAFTED FOR A BEAUTIFUL DINING EXPERIENCE.</p>

            </div>

        </footer>
    );
}

export default Footer;
