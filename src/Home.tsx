import { Container } from "react-bootstrap";
import "./Home.css";
import Header from "./Header";
import imgArch2 from "./assets/psacontent/blog1/Unbenannt6.jpeg";
import imgMoebel from "./assets/psacontent/moebel/moebel4.jpg";
import imgPentagon from "./assets/psacontent/pentagonhouse/pentagon1.jpeg";
import imgHeiderhof from "./assets/psacontent/blog3/Unbenannt.jpeg";
import Footer from "./Footer";
import Blackcontentcenter from "./components/BlackcontentCenter";
import SEO from "./components/SEO";

function Home() {
    return (
        <>
            <Container fluid>

                <Header />
                <SEO
                    title="Startseite"
                    description="PSA Architektur – Projektentwicklung, Sanierung und innovative Architektur in Nürnberg. Modulares Bauen, Plattformbauweise und elementiertes Bauen."
                    canonical="/start"
                />
                <Blackcontentcenter title="PSA" text1="Projektentwicklung, Sanierung, Architektur" />

                <div className="container mt-5 mb-5">
                    <h2 className="blog-section-title">Aktuelles</h2>
                    <div className="row mt-4 align-items-stretch">
                        <div className="col-12 col-md-6 col-lg-4 mb-4">
                            <a href="/blog/3" className="blog-card-link h-100">
                                <div className="blog-card h-100">
                                    <img src={imgHeiderhof} alt="Sanierungsobjekt Bonn, Heiderhof" className="blog-card-img" />
                                    <div className="blog-card-body">
                                        <span className="blog-card-date">1. Juni 2026 · Sanierung</span>
                                        <h3 className="blog-card-title">Neues Sanierungsobjekt: Bonn, Heiderhof</h3>
                                        <p className="blog-card-text">
                                            PSA Architektur übernimmt ein neues Sanierungsobjekt in Bonn, Heiderhof.
                                        </p>
                                        <span className="blog-card-read-more">Weiterlesen →</span>
                                    </div>
                                </div>
                            </a>
                        </div>
                        <div className="col-12 col-md-6 col-lg-4 mb-4">
                            <a href="/blog/2" className="blog-card-link h-100">
                                <div className="blog-card h-100">
                                    <img src={imgPentagon} alt="Pentagon Villa" className="blog-card-img" />
                                    <div className="blog-card-body">
                                        <span className="blog-card-date">24. März 2026 · Projekt</span>
                                        <h3 className="blog-card-title">Pentagon Villa</h3>
                                        <p className="blog-card-text">
                                            Realisiertes Wohnhaus mit pentagonaler Grundrissgeometrie — unkonventionelle Raumstrukturen und individuelle Wohnqualität.
                                        </p>
                                        <span className="blog-card-read-more">Weiterlesen →</span>
                                    </div>
                                </div>
                            </a>
                        </div>
                        <div className="col-12 col-md-6 col-lg-4 mb-4">
                            <a href="/blog/1" className="blog-card-link h-100">
                                <div className="blog-card h-100">
                                    <img src={imgArch2} alt="Projektentwicklung" className="blog-card-img" style={{ objectPosition: 'center 70%' }} />
                                    <div className="blog-card-body">
                                        <span className="blog-card-date">16. März 2026</span>
                                        <h3 className="blog-card-title">Neue Wohneinheiten in nachhaltiger Bauweise</h3>
                                        <p className="blog-card-text">
                                            PSA Architektur realisiert ein neues Wohnprojekt mit innovativer Projektentwicklung
                                            und ressourcenschonender Bauweise. Erfahren Sie mehr über unseren Ansatz und die
                                            geplanten Maßnahmen.
                                        </p>
                                        <span className="blog-card-read-more">Weiterlesen →</span>
                                    </div>
                                </div>
                            </a>
                        </div>
                        <div className="col-12 col-md-6 col-lg-4 mb-4">
                            <a href="/moebel" className="blog-card-link h-100">
                                <div className="blog-card h-100">
                                    <img src={imgMoebel} alt="Schreibtisch Aaron" className="blog-card-img" />
                                    <div className="blog-card-body">
                                        <span className="blog-card-date">16. März 2026 · Möbel</span>
                                        <h3 className="blog-card-title">Schreibtisch &bdquo;Aaron&ldquo;</h3>
                                        <p className="blog-card-text">
                                            Präzise Handwerkskunst trifft moderne Technik: der höhenverstellbare Schreibtisch
                                            mit CNC-gefertigter Tischplatte, integrierten Tanks und vollständig ohne Metallteile.
                                        </p>
                                        <span className="blog-card-read-more">Zum Produkt →</span>
                                    </div>
                                </div>
                            </a>
                        </div>
                    </div>
                </div>

                <Footer />
            </Container>
        </>
    );
}
export default Home;
