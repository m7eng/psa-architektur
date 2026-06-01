import Header from "./Header";
import Footer from "./Footer";
import Blackcontent from "./components/Blackcontent";
import Whitecontent from "./components/Whitecontent";
import Gallery from "./components/Gallery";
import MyButton from "./components/MyButton";

import img1 from "./assets/psacontent/sanierung/san1.png";
import img2 from "./assets/psacontent/sanierung/san2.png";
import img3 from "./assets/psacontent/sanierung/san3.png";
import img4 from "./assets/psacontent/sanierung/san4.png";

const images = [img1, img2, img3, img4];

function Sanierung() {
    return (
        <>
            <Header />

            <Blackcontent
                title="Sanierung"
                text1="Das Architekturbüro PSA bietet professionelle Sanierungsdienstleistungen an, um bestehende Gebäude zu modernisieren und ihre Lebensdauer zu verlängern."
                text2="Das Büro entwickelt maßgeschneiderte Lösungen, die sowohl ästhetisch als auch funktional überzeugen. Mit einem Fokus auf Nachhaltigkeit und Effizienz verwandeln wir alte Strukturen in zeitgemäße, energieeffiziente Bauwerke."
            />

            <Whitecontent title="Realisierte Beispiele" />

            <Gallery images={images} />

            <div style={{ display: "flex", justifyContent: "center", padding: "64px 0 80px" }}>
                <MyButton caption="Vereinbarung Kostenfreies Erstgespräch" link="/kontakt" />
            </div>

            <Footer />
        </>
    );
}
export default Sanierung;
