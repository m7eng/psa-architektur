import Header from "../Header";
import SEO from "../components/SEO";
import Footer from "../Footer";
import Blackcontent from "../components/Blackcontent";
import Gallery from "../components/Gallery";

import bild1 from "../assets/psacontent/blog3/Unbenannt.jpeg";
import bild2 from "../assets/psacontent/blog3/2.jpeg";
import bild3 from "../assets/psacontent/blog3/3.jpeg";
import bild4 from "../assets/psacontent/blog3/4.jpeg";
import bild5 from "../assets/psacontent/blog3/5.jpeg";
import bild6 from "../assets/psacontent/blog3/6.jpeg";

const images = [bild1, bild2, bild3, bild4, bild5, bild6];

function Blog3() {
    return (
        <>
            <Header />
            <SEO
                title="Neues Sanierungsobjekt: Bonn, Heiderhof"
                description="PSA Architektur übernimmt ein neues Sanierungsobjekt in Bonn, Heiderhof."
                canonical="/blog/3"
            />

            <Blackcontent
                title="Neues Sanierungsobjekt: Bonn, Heiderhof"
                text1="1. Juni 2026 · Sanierung"
                text2="PSA Architektur freut sich, ein neues Sanierungsobjekt in Bonn, Heiderhof vorzustellen."
                text3="Weitere Informationen zum Projekt folgen in Kürze."
            />

            <Gallery images={images} />

            <div style={{ height: "80px" }} />

            <Footer />
        </>
    );
}
export default Blog3;
