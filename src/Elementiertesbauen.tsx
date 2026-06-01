import Header from "./Header";
import Footer from "./Footer";
import Blackcontent from "./components/Blackcontent";
import Whitecontent from "./components/Whitecontent";
import Gallery from "./components/Gallery";
import MyButton from "./components/MyButton";

import im8 from "./assets/psacontent/elementiert/gebautesbespie.jpg";
import im9 from "./assets/psacontent/2024-06-19_15-50.png";

const images = [im8, im9];

function Elementiertebauweise() {
    return (
        <>
            <Header />

            <Blackcontent
                title="Elementierte Bauweise"
                text1="Bei der elementierten Bauweise werden die Wände vollständig in einem Werk vorgefertigt, einschließlich der Integration von Leerrohren für Elektroinstallationen und Dosen für Schalter und Steckdosen."
                text2="Die vorgefertigten Wände werden mithilfe eines Schwerlastkrans auf der Baustelle montiert, möglicherweise zusammen mit vorgefertigten Decken- und Dachelementen. Dieser Ansatz ähnelt dem Zusammenbau eines Baukastens, bei dem das Haus aus vorgefertigten Einzelteilen vor Ort zusammengesetzt wird."
            />

            <Whitecontent
                title="2 Doppelhaushälften"
                text1="Fertigstellung 2000, mit 5 WE ca. 300 qm WFL. Fertigung durch Fa. Finnholz, Lienen / Zimmerei Weihmann, Ahnsen."
            />

            <Whitecontent
                title="Gemeindezentrum Obernkirchen / Vehlen"
                text1="Neubau eines Gemeindezentrums, bestehend aus einem zweigeschossigen Gebäude mit einer Wohnung im Obergeschoss und öffentlicher Nutzung im Erdgeschoss sowie einem Gemeindesaal."
                text2="Das Gebäude wurde in Holztafelbauweise errichtet. Die Geschossdecken sind Holzbalkendecken (BSH bzw. FSH-Balken) mit tragender Beplankung aus BFU-Platten."
                text3="Bauherr: Landeskirche Schaumburg-Lippe · Entwurf: Dipl.-Ing. Holger Gurcke · Tragwerksplanung: Ingenieurbüro kgs, Hildesheim · Ausführung: Rolf Barkmann GmbH · Fertigstellung: 1997"
            />

            <Gallery images={images} />

            <Whitecontent title="Video — Elementiertes Bauen" />

            <div style={{ display: "flex", justifyContent: "center", padding: "32px 0 64px" }}>
                <iframe
                    width="560"
                    height="400"
                    src="https://www.youtube.com/embed/NPAaqAniCeU?rel=0"
                    style={{ maxWidth: "100%", border: "none" }}
                />
            </div>

            <div style={{ display: "flex", justifyContent: "center", padding: "0 0 80px" }}>
                <MyButton caption="Zur Modularen Bauweise" link="/modularebauweise" />
            </div>

            <Footer />
        </>
    );
}
export default Elementiertebauweise;
