import Header from "./Header";
import Footer from "./Footer";
import Blackcontent from "./components/Blackcontent";
import Whitecontent from "./components/Whitecontent";
import Gallery from "./components/Gallery";
import MyButton from "./components/MyButton";

import element1 from "./assets/psacontent/plattform/1_element1.jpg";
import element2 from "./assets/psacontent/plattform/2_element.jpg";
import element3 from "./assets/psacontent/plattform/3_element3.jpg";
import element4 from "./assets/psacontent/plattform/4_element2.jpg";
import element5 from "./assets/psacontent/plattform/5_element11.jpg";
import element6 from "./assets/psacontent/plattform/6_element10.jpg";
import element7 from "./assets/psacontent/plattform/7_element7.jpg";
import element8 from "./assets/psacontent/plattform/8_element12.jpg";
import element9 from "./assets/psacontent/plattform/9_element4.jpg";
import element10 from "./assets/psacontent/plattform/10_element5.jpg";
import element11 from "./assets/psacontent/plattform/11_element8.jpg";
import element12 from "./assets/psacontent/plattform/12_elemtn.jpg";
import element13 from "./assets/psacontent/plattform/13_sdfdfss.jpg";
import element14 from "./assets/psacontent/plattform/14_sdfdfss.jpg";
import element15 from "./assets/psacontent/plattform/15_bild.jpg";
import element16 from "./assets/psacontent/plattform/16_bild.jpg";
import element17 from "./assets/psacontent/plattform/17_bild.jpg";

const galleryBueckeburg = [element1, element2, element3, element4, element5, element6, element7, element8, element9, element10, element11, element12, element13, element14];
const galleryDortmund = [element15, element16, element17];

function Plattformbauweise() {
    return (
        <>
            <Header />

            <Blackcontent
                title="Plattform Bauweise"
                text1="1964 führte Mercedes-Benz die Plattformbauweise ein — ein Schritt, der entscheidend für ihren Erfolg in der Automobilfertigung war. Diese Methode ermöglichte es, eine gemeinsame Basisarchitektur für mehrere Modelle zu verwenden, was zu einer Senkung der Kosten pro Fahrzeug führte."
                text2="Dieses Prinzip habe ich auch in die Planung von Gebäuden übertragen. Hier dient die Plattform als Treppenhaus mit Fahrstuhl und definiert die vertikale Erschließung, ergänzt durch einen horizontalen Erschließungskern pro Geschoss. Auf dieser Basis können Grundrisse mit bis zu 4 Wohneinheiten pro Geschoss und einer individuell angepassten Geometrie sowie variabler Geschosszahl entwickelt werden."
            />

            <Whitecontent title="Bückeburg, 2019 — 2 Blocks à 14 WE auf Tiefgarage" />

            <Gallery images={galleryBueckeburg} />

            <Whitecontent title="Zweifamilienhaus, Dortmund" />

            <Gallery images={galleryDortmund} />

            <div style={{ display: "flex", justifyContent: "center", padding: "64px 0 80px" }}>
                <MyButton caption="Zur Elementierten Bauweise" link="/elementiertebauweise" />
            </div>

            <Footer />
        </>
    );
}
export default Plattformbauweise;
