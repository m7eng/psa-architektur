import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
    return (
        <footer className="footer">
            <div className="footer-inner">
                <div className="footer-links">
                    <Link to="/impressum">Impressum</Link>
                    <Link to="/datenschutz">Datenschutz</Link>
                </div>
                <div className="footer-copy">
                    &copy; 2026 PSA-Architektur
                </div>
                <div className="footer-credit">
                    Design <a href="https://www.modseven.net" target="_blank" rel="noopener noreferrer">ModSeven</a>
                </div>
            </div>
        </footer>
    );
}
export default Footer;
