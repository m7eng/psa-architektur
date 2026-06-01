import Header from "../Header";
import SEO from "../components/SEO";
import Footer from "../Footer";
import Blackcontent from "../components/Blackcontent";
import Whitecontent from "../components/Whitecontent";
import Gallery from "../components/Gallery";
import "./Blog1.css";

import blog1 from "../assets/psacontent/blog1/blog1.jpg";
import blog2 from "../assets/psacontent/blog1/blog2.jpg";
import blog3 from "../assets/psacontent/blog1/blog3.jpg";
import blog4 from "../assets/psacontent/blog1/blog4.jpg";
import unbenannt from "../assets/psacontent/blog1/Unbenannt.jpeg";
import unbenannt2 from "../assets/psacontent/blog1/Unbenannt2.jpeg";
import unbenannt3 from "../assets/psacontent/blog1/Unbenannt3.jpeg";
import unbenannt4 from "../assets/psacontent/blog1/Unbenannt4.jpeg";
import unbenannt5 from "../assets/psacontent/blog1/Unbenannt5.jpeg";
import unbenannt6 from "../assets/psacontent/blog1/Unbenannt6.jpeg";

const images = [blog1, blog2, blog3, blog4, unbenannt, unbenannt2, unbenannt3, unbenannt4, unbenannt5, unbenannt6];

function Blog1() {
    return (
        <>
            <Header />
            <SEO
                title="Neubau Nürnberg – Zweifamilienhaus"
                description="PSA Architektur realisiert ein zweigeschossiges Zweifamilienhaus in Nürnberg in nachhaltiger Massivbauweise. Fertigstellung Juni 2026."
                canonical="/blog/1"
            />

            <Blackcontent
                title="Neubau Nürnberg — Zweifamilienhaus"
                text1="16. März 2026 · Projektentwicklung"
                text2="Im Herzen von Nürnberg realisiert PSA Architektur ein zweigeschossiges Zweifamilienhaus in zeitgemäßer Massivbauweise. Das Projekt verbindet funktionale Grundrisse mit hochwertiger Materialität und einem klaren, zurückhaltenden Erscheinungsbild, das sich sensibel in die bestehende Bebauung einfügt."
                text3="Das Gebäude befindet sich derzeit im Bau. Beide Wohneinheiten verfügen über großzügige Wohn- und Essbereiche sowie private Außenbereiche. Die kompakte Kubatur minimiert Wärmeverluste und erfüllt den KfW-40-Standard."
            />

            <Whitecontent
                title="Konzept & Planung"
                text1="Die städtebauliche Setzung orientiert sich an der vorhandenen Traufhöhe und nimmt die Fluchten der Nachbarbebauung auf. Ein schmaler Versatz der Fassade gliedert das Volumen und verleiht dem Gebäude eine klare Gliederung."
                text2="Im Erdgeschoss befindet sich die barrierefreie Wohneinheit mit direktem Gartenzugang. Das Obergeschoss erschließt eine kompakte Galerie, die Wohnen und Arbeiten verbindet."
                text3="Das Außenmauerwerk besteht aus einem Gitterziegel (Cortiso), dessen Hohlräume mit Steinwolle ausgefüllt sind. So kann auf eine umweltschädliche Polystyrol-Dämmung verzichtet werden."
            />

            <Gallery images={images} />

            <Whitecontent
                title="Nachhaltigkeit & Bauweise"
                text1="Sämtliche Baustoffe werden nach Kriterien der Kreislaufwirtschaft ausgewählt. Die Haustechnik setzt auf eine Luftwärmepumpe in Kombination mit einer Photovoltaikanlage auf dem Satteldach, was eine nahezu autarke Energieversorgung ermöglicht."
                text2="Die Fertigstellung beider Einheiten ist für Juni 2026 vorgesehen. PSA Architektur übernimmt die Leistungsphasen 1–8 gemäß HOAI."
            />

            <div style={{ height: "80px" }} />

            <Footer />
        </>
    );
}
export default Blog1;
