import Header from "./Header";
import Footer from "./Footer";
import Whitecontent from "./components/Whitecontent";
import Blackcontent from "./components/Blackcontent";
import Gallery from "./components/Gallery";
import MyButton from "./components/MyButton";

import image1 from "./assets/psacontent/wohnen9we.png";
import image2 from "./assets/psacontent/pflegebsp.png";
import image4 from "./assets/psacontent/efhdhrh.png";
import image5 from "./assets/psacontent/efhmodulmodell.png";
import image6 from "./assets/psacontent/efhanimation.png";
import image7 from "./assets/psacontent/planungegwghbd.png";
import image8 from "./assets/psacontent/hotelboardinghouse.png";
import image9 from "./assets/psacontent/modelpflege.png";
import image10 from "./assets/psacontent/modelpflegeam11.png";
import image11 from "./assets/psacontent/bsparpartmenthaus.png";
import image12 from "./assets/psacontent/bspgeschoss.png";
import image13 from "./assets/psacontent/modular/orthogon_allgemein/1_infografik.png";
import image14 from "./assets/psacontent/orthjogonmodell.png";
import image15 from "./assets/psacontent/orthogonplanungsraster.png";
import image16 from "./assets/psacontent/orthogonmodul.png";
import image17 from "./assets/psacontent/modelhuelle.png";
import image18 from "./assets/psacontent/modellmikro.png";
import image19 from "./assets/psacontent/bspmikro.png";
import image20 from "./assets/psacontent/bspplanungegwohn.png";
import image21 from "./assets/psacontent/bspwohnanimation.png";
import image22 from "./assets/psacontent/pflegezimmerm11.png";
import image23 from "./assets/psacontent/apartmentmodul1112.png";

const galleryEFH = [image4, image5, image6, image7];
const galleryPflege = [image8, image9, image10];
const galleryBeispiele = [image1, image2, image11, image12];
const galleryOrthogon = [image13, image16, image15, image14, image17, image18, image19, image20, image21, image22, image23];

function Novivu() {
    return (
        <>
            <Header />

            <Blackcontent
                title="PSA für Novivu i.G."
                text1="Entwickelt innovative Wohn- und Nutzungskonzepte für die Herausforderungen unserer Zeitepoche"
            />

            <Whitecontent
                title="Präfatio"
                text1="In jeder Lebensphase wird gewohnt. Bedürfnisse und Ansprüche sind jedoch über die Lebensphasen keine Konstante und bedürfen der Anpassung. Auch die Rahmenbedingungen in denen Wohnen realisiert werden kann und muss, verändern sich laufend. Herausforderungen, ähnlich wie die heutigen, hat es auch zu anderen Zeitepochen gegeben. So ist zur Zeit der Industrialisierung der Bedarf an Wohnraum in den industriellen Ballungszentren, wie bspw. dem Ruhrgebiet, in kurzer Zeit enorm gestiegen und hat große soziale Nöte erzeugt."
                text2="Männer wie Raiffeisen und Bodelschwingh setzten im Reichstag durch, dass die Industrie Wohnungen für ihre Arbeiter errichten mussten. Gleichzeitig wurde die Idee des Bausparens zur Finanzierung von Eigentum forciert. Damit gaben sie ein Beispiel dafür, wie weitsichtige Gestaltung der Rahmenbedingungen durch die Politik, eine positive Entwicklung des Wohnungsmarktes zu Gunsten von Normalverdienern gefördert werden kann."
                text3="Bauliche Zeitzeugen aus dieser Epoche des Werkswohnungsbaus sind noch heute zu finden. In einigen Fällen sind diese Werkssiedlungen immer noch attraktive, unter Denkmalschutz stehende, Wohnquartiere."
                text4="Den heutigen Herausforderungen zu begegnen und attraktive Wohnlösungen unter widrigen Rahmenbedingungen für breite Bevölkerungsschichten zu entwickeln, ist auch Zielsetzung der Novivu."
            />

            <Whitecontent
                title="Charakteristik der heutigen Herausforderungen"
                text1="— Baugrund, knapp und teuer."
                text2="— Baukosten, auf hohem Niveau."
                text3="— Kapitaldienst, ca. 5 %."
            />

            <Whitecontent
                title="Anforderung und Zielsetzung — ORTHOGON"
                text1="Holz ist ein nachwachsender Rohstoff der die Fähigkeit hat, CO2 zu binden. Dieses bleibt beim Holzbau dauerhaft im Material gebunden und es entsteht kein zusätzliches CO2 wie beim konventionellen Bau. Pro m³ Holz werden 1 Tonne CO2 gebunden."
                text2="Die Wohnkosten z.B. einer Familie mit 2 Kindern (ohne Nebenkosten) für 112 qm sollen 30% eines durchschnittlichen Netto-Einkommens nicht übersteigen. Der energieeffiziente Holz-Modulbau ist Grundlage für eine serielle Fertigung und ermöglicht über den Wiederholungsfaktor niedrigere Projektkosten und daraus resultierend angemessene Projekt-Renditen."
            />

            <Whitecontent
                title="Anforderungen und Ziele"
                text1="— Wohn-Nutzungszeit leasen statt Immobilie kaufen."
                text2="— Baukostenreduktion durch serielle Modulfertigung."
                text3="— Schnellere und kostensichere Planung durch Baukastensystem."
                text4="— Rückbau unter Wiederverwendung der Baustoffe (Nachhaltigkeit)."
                text5="— Nachwachsender Rohstoff Holz ermöglicht eine ausgeglichene Ökobilanz des Bauens."
            />

            <Whitecontent
                title="Der Baustoff Holz"
                text1="Holz ist ein extrem langlebiges Baumaterial. Die Verarbeitung als CLT-Baustoff und die maschinelle Fertigung garantieren eine hohe Maßgenauigkeit und eine gleichbleibend hohe Qualität."
                text2="Die Orthogon-Module bestehen in ihrer statischen Grundstruktur aus CLT-Massivholzplatten (CLT = Cross Laminated Timber). Der Aufbau der CLT-Massivholzplatten besteht aus mindestens drei Lagen kreuzweise verklebter Einschichtplatten. Die Verklebung erfolgt mit formaldehydfreien Klebstoffen."
            />

            <Whitecontent
                title="ORTHOGON"
                text1={'Die Nutzung des patentrechtlich geschützten Holzmodul-Baukastensystems basierend auf dem Grundmodul \u201EOrthocon\u201C wird von Architekt Holger Gurcke (Patentinhaber) der NOVIVU i.G. zur Verfügung gestellt.'}
                text2="Dadurch dass das Seitenverhältnis der Breite zur Länge 1 zu 2 beträgt, wird ermöglicht, die Module in anderen Geschossen um 90° zu drehen, ohne das Planungsraster zu verlassen. Das gewählte Planungsraster von 3,26 m auf 6,52 m wurde sorgfältig ausgewählt, um maximale Kombinationsmöglichkeiten für unterschiedliche Nutzungen zu gewährleisten."
            />

            <Gallery images={galleryOrthogon} />

            <Whitecontent
                title="Moduluntertypen für EFH, DH und RH"
                text1="— Einfamilienhaus (EFH)"
                text2="— Doppelhaus (DHS)"
                text3="— Reihenmittelhaus (RMH)"
                text4="— Mehrfamilienhaus (MFH)"
                text5="— Hotel (HO) / Boardinghouse (BHS)"
                text6="— Pflegeeinrichtung (PFG) / Betreutes Wohnen (BW)"
            />

            <Gallery images={galleryEFH} />

            <Whitecontent
                title="Hotel, Boardinghaus und Pflegeeinrichtungen"
                text1="Für die Nutzungen Hotel, Boardinghouse, Pflege und Betreutes Wohnen kommen identische Modul-Untertypen zum Einsatz."
            />

            <Gallery images={galleryPflege} />

            <Whitecontent
                title="Propositum"
                text1="Mit einer beschränkten Anzahl an Modulen eine maximale Anzahl an Bauaufgaben lösen."
            />

            <Whitecontent
                title="Modellhafte Darstellung"
                text1="Beispielhafte Anwendungen des ORTHOGON-Systems für verschiedene Nutzungsarten."
            />

            <Gallery images={galleryBeispiele} />

            <div style={{ display: "flex", justifyContent: "center", padding: "64px 0 80px" }}>
                <MyButton caption="Zur Plattform Bauweise" link="/plattformbauweise" />
            </div>

            <Footer />
        </>
    );
}
export default Novivu;
