import Header from "../Header";
import SEO from "../components/SEO";
import Footer from "../Footer";
import Blackcontent from "../components/Blackcontent";
import Gallery from "../components/Gallery";

import pentagon1 from "../assets/psacontent/pentagonhouse/pentagon1.jpeg";
import pentagon2 from "../assets/psacontent/pentagonhouse/pentagon2.jpeg";
import pentagon3 from "../assets/psacontent/pentagonhouse/pentagon3.jpeg";
import pentagon4 from "../assets/psacontent/pentagonhouse/pentagon4.jpeg";

const images = [pentagon1, pentagon2, pentagon3, pentagon4];

function Blog2() {
    return (
        <>
            <Header />
            <SEO
                title="Pentagon Villa – Entwurf"
                description="Ein realisiertes Wohnhaus mit pentagonaler Grundrissgeometrie. PSA Architektur setzt konsequent auf unkonventionelle Raumstrukturen und individuelle Wohnqualität."
                canonical="/blog/2"
            />

            <Blackcontent
                title="Pentagon Villa"
                text1="24. März 2026 · Projekt"
                text2="Ein realisiertes Wohnhaus mit pentagonaler Grundrissgeometrie — ein Projekt, das konsequent unkonventionelle Raumstrukturen umsetzt und neue Wohnqualitäten schafft."
                text3="Die besondere Geometrie des Grundrisses erzeugt Räume mit individuellem Charakter und einer Raumwirkung, die mit rechteckigen Grundrissen nicht erreichbar wäre."
            />

            <Gallery images={images} />

            <div style={{ height: "80px" }} />

            <Footer />
        </>
    );
}
export default Blog2;
