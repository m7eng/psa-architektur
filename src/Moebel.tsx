import Header from "./Header";
import SEO from "./components/SEO";
import Footer from "./Footer";
import Blackcontent from "./components/Blackcontent";
import Whitecontent from "./components/Whitecontent";
import Gallery from "./components/Gallery";
import MyButton from "./components/MyButton";
import "./Moebel.css";

import videotisch from "./assets/psacontent/moebel/videotisch.mp4";
import tischGif from "./assets/psacontent/moebel/ezgif.com-animated-gif-maker.gif";
import moebel1 from "./assets/psacontent/moebel/moebel1.jpg";
import moebel2 from "./assets/psacontent/moebel/moebel2.jpg";
import moebel3 from "./assets/psacontent/moebel/moebel3.jpg";
import moebel4 from "./assets/psacontent/moebel/moebel4.jpg";
import table2 from "./assets/psacontent/tableimages/table_2.jpeg";
import table3 from "./assets/psacontent/tableimages/table_3.jpeg";
import table4 from "./assets/psacontent/tableimages/table_4.jpeg";
import table5 from "./assets/psacontent/tableimages/table_5.jpeg";
import table6 from "./assets/psacontent/tableimages/table_6.jpeg";
import table7 from "./assets/psacontent/tableimages/table_7.jpeg";
import table8 from "./assets/psacontent/tableimages/table_8.jpeg";
import table9 from "./assets/psacontent/tableimages/table_9.jpeg";
import table10 from "./assets/psacontent/tableimages/table_10.jpeg";
import table11 from "./assets/psacontent/tableimages/table_11.jpeg";
import table12 from "./assets/psacontent/tableimages/table_12.jpeg";
import table13 from "./assets/psacontent/tableimages/table_13.jpeg";
import table14 from "./assets/psacontent/tableimages/table_14.jpeg";
import table15 from "./assets/psacontent/tableimages/table_15.jpeg";
import table16 from "./assets/psacontent/tableimages/table_16.jpeg";
import table17 from "./assets/psacontent/tableimages/table_17.jpeg";
import table18 from "./assets/psacontent/tableimages/table_18.jpeg";
import table19 from "./assets/psacontent/tableimages/table_19.jpeg";
import table20 from "./assets/psacontent/tableimages/table_20.jpeg";
import table21 from "./assets/psacontent/tableimages/table_21.jpeg";
import table22 from "./assets/psacontent/tableimages/table_22.jpeg";
import table23 from "./assets/psacontent/tableimages/table_23.jpeg";
import table24 from "./assets/psacontent/tableimages/table_24.jpeg";
import table25 from "./assets/psacontent/tableimages/table_25.jpeg";

const moebelImages = [
    moebel1, moebel2, moebel3, moebel4,
    table2, table4, table5,
    table10,  table13,
    table14,  table18, table19,
    table20, table22, table23, table24, table25
];

function Moebel() {
    return (
        <>
            <Header />
            <SEO
                title='Schreibtisch "Aaron"'
                description='Der Schreibtisch „Aaron" – CNC-präzise gefertigt, höhenverstellbar, vollständig ohne Metallteile. Mit integrierten Tanks, Steckdose und USB-Anschlüssen.'
                canonical="/moebel"
            />

            <Blackcontent
                title={`Schreibtisch \u201EAaron\u201C`}
                text1="Der Schreibtisch vereint präzise Handwerkskunst mit durchdachter Funktionalität und moderner Technik."
                text2="Die Tischplatte besteht aus hochwertigem, weiß beschichtetem Schichtholz und verfügt über zwei integrierte Schubkästen sowie einen komfortablen Tastaturauszug."
                text3="Die Konstruktion ist CNC-präzise gefertigt und kommt vollständig ohne Metallteile aus — ein besonderes Qualitätsmerkmal für Langlebigkeit und materialreine Ausführung."
                text4="Unterhalb der Tischplatte sind zwei von oben zugängliche Untertisch-Tanks sowie ein separater Techniktank angeordnet. Sämtliche Tanks sind über flächenbündig eingelassene Deckel erreichbar und sorgen für unsichtbare Technikorganisation."

            />

            <Whitecontent
                title="Ausstattungsmerkmale"
                text1="Vorbereitung zur Aufnahme eines Bildschirmhalters"
                text2="Integrierte Steckdose mit USB-A- und USB-C-Anschluss"
                text3="Kabeldurchführung zur geordneten Führung von Leitungen in den Techniktank"
                text4="Der Techniktank ist optimal ausgelegt zur Aufnahme eines Mac mini (20 x 20 x 9,5 cm) oder alternativ für externe Laufwerke, Speichergeräte bzw. eine Steckdosenleiste."
                text5="Das stabile Untergestell aus schwarz beschichtetem Stahlblech ermöglicht eine stufenlose elektrische Höhenverstellung für ergonomisches Arbeiten im Sitzen und Stehen."
            />


            <div className="moebel-gif-section">
                <img src={tischGif} className="moebel-gif" alt="Schreibtisch Animation" />
            </div>

            <Gallery images={moebelImages} />

            <div className="moebel-closing-section">
                <div className="moebel-section-label-inner">Video</div>
                <video
                    src={videotisch}
                    className="moebel-video"
                    controls
                    playsInline
                />
                <div className="moebel-price-block">
                    <div className="moebel-price-label">Preis</div>
                    <div className="moebel-price-row">
                        <span className="moebel-price-intro">Einführungspreis: 1.750 €</span>
                        <span className="moebel-price-regular">Regulär: 1.999 €</span>
                    </div>
                </div>
                <MyButton caption="Jetzt bestellen" link="/kontakt" />
            </div>

            <Footer />
        </>
    );
}
export default Moebel;
