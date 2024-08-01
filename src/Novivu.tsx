
import { Col, Container, Offcanvas, Row, } from "react-bootstrap";
import Header from "./Header";
import Footer from "./Footer";
import mod1 from "./assets/psacontent/mod1.jpg"
import mod2 from "./assets/psacontent/mod2.jpg"
import mod3 from "./assets/psacontent/mod3.jpg"
import Imageboard from "./components/Imageboard";
import { useState } from "react";
import Whitecontent from "./components/Whitecontent";
import Blackcontent from "./components/Blackcontent";

import image1 from "./assets/psacontent/wohnen9we.png"
import image2 from "./assets/psacontent/pflegebsp.png"
import image3 from "./assets/psacontent/appartmentbsp.png"
import image4 from "./assets/psacontent/efhdhrh.png"
import image5 from "./assets/psacontent/efhmodulmodell.png"
import image6 from "./assets/psacontent/efhanimation.png"
import image7 from "./assets/psacontent/planungegwghbd.png"
import image8 from "./assets/psacontent/hotelboardinghouse.png"
import image9 from "./assets/psacontent/modelpflege.png"
import image10 from "./assets/psacontent/modelpflegeam11.png"

import imgArrow from "./assets/arrow.png";

import image11 from "./assets/psacontent/bsparpartmenthaus.png"
import image12 from "./assets/psacontent/bspgeschoss.png"
import image13 from "./assets/psacontent/modular/orthogon_allgemein/1_infografik.png"
import image14 from "./assets/psacontent/orthjogonmodell.png"
import image15 from "./assets/psacontent/orthogonplanungsraster.png"
import image16 from "./assets/psacontent/orthogonmodul.png"
import image17 from "./assets/psacontent/modelhuelle.png"
import image18 from "./assets/psacontent/modellmikro.png"
import image19 from "./assets/psacontent/bspmikro.png"
import image20 from "./assets/psacontent/bspplanungegwohn.png"
import image21 from "./assets/psacontent/bspwohnanimation.png"
import image22 from "./assets/psacontent/pflegezimmerm11.png"
import image23 from "./assets/psacontent/apartmentmodul1112.png"
import ImageboardResize from "./components/ImageboardResize";
function Novivu() {
    const [show, setShow] = useState(false);
    const [myText, setMytext] = useState("");
    const [myHeading, setMyHeading] = useState("");

    const handleClose = () => setShow(false);
    const handleShow = (heading: string, text: string) => {
        setMyHeading(heading);
        setMytext(text);
        setShow(true);

    }


    return (
        <>
            <Row className="mt-5 mb-1">
                <Header />
            </Row>

            <Blackcontent title="NOVIVU" text1="Entwickelt innovative Wohn- und Nutzungskonzepte für die Herausforderungen unserer Zeitepoche" />
            <Whitecontent title="Präfatio"
                text1="In jeder Lebensphase wird gewohnt. Bedürfnisse und Ansprüche sind jedoch über die Lebensphasen keine Konstante und bedürfen der Anpassung. Auch die Rahmenbedingungen in denen Wohnen realisiert werden kann und muss, verändern sich laufend.  Herausforderungen, ähnlich wie die heutigen, hat es auch zu anderen Zeitepochen gegeben. So ist zur Zeit der Industrialisierung der Bedarf an Wohnraum in den industriellen Ballungszentren, wie bspw. dem Ruhrgebiet, in kurzer Zeit enorm gestiegen und hat große soziale Nöte erzeugt."
                text2="Männer wie Raiffeisen und Bodelschwingh setzten im Reichstag durch, dass die Industrie Wohnungen für ihre Arbeiter errichten mussten. Gleichzeitig wurde die Idee des Bausparens zur Finanzierung von Eigentum forciert. Damit gaben sie ein Beispiel dafür, wie weitsichtige Gestaltung der Rahmenbedingungen durch die Politik, eine positive Entwicklung des Wohnungsmarktes zu Gunsten von Normalverdienern gefördert werden kann."
                text3="Bauliche Zeitzeugen aus dieser Epoche des Werkswohnungsbaus sind noch heute zu finden. In einigen Fällen sind diese Werkssiedlungen immer noch attraktive, unter Denkmalschutz stehende, Wohnquartiere."
                text4="Den heutigen Herausforderungen zu begegnen und attraktive Wohnlösungen unter widrigen Rahmen- bedingungen für breite Bevölkerungsschichten zu entwickeln, ist auch Zielsetzung der NOVIVU."
            />


            <Whitecontent title="Charakteristik der heutigen Herausforderungen"
                text1="- Baugrund, knapp und teuer."
                text2="- Baukosten, auf hohem Niveau."
                text3="- Kapitaldienst, ca. 5 %."

            />
            <Whitecontent title="Anforderung und Zielsetzung zu Bauweise mit dem Holzmodul-Baukastensystem „ORTHOGON“"
                text1="Nachhaltig und Ökologisch"
                text2="Holz ist ein nachwachsender Rohstoff der die Fähigkeit hat, CO2 zu binden.
            Dieses bleibt beim Holzbau dauerhaft im Material gebunden und es entsteht kein zusätzliches CO2 wie beim konventionellen Bau.
            Pro m3 Holz werden 1 Tonne CO2 gebunden."
                text3="Wirtschaftlich und Effizient"
                text4="Die Wohnkosten z.B. einer Familie mit 2 Kindern (ohne Nebenkosten) für 112 qm sollen 30% eines durchschnittlichen Netto-Einkommens (2020 = 3.600€ = 1.100€) nicht übersteigen (regional anzupassen). "
                text5="Der energieeffiziente Holz-Modulbau ist Grundlage für eine serielle Fertigung und ermöglicht über den Wiederholungsfaktor niedrigere Projektkosten und daraus resultierend angemessene Projekt-Renditen."
            />

            <Whitecontent title="Anforderungen und Ziele in Stichworten"
                text1="- Wohn-Nutzungszeit leasen statt Immobilie kaufen."
                text2="- Baukostenreduktion durch serielle Modulfertigung."
                text3="- Schnellere und kostensichere Planung durch Baukastensystem."
                text4="- Rückbau unter Wiederverwendung der Baustoffe (Nachhaltigkeit)."
                text5="- Nachwachsender Rohstoff Holz ermöglicht  eine ausgeglichene Ökobilanz des Bauens."
            />

            <Whitecontent title="DER BAUSTOFF HOLZ"
                text1="Holz ist ein extrem langlebiges Baumaterial."
                text2="Die Verarbeitung als CLT-Baustoff und die maschinelle Fertigung garantieren eine hohe Maßgenauigkeit und eine gleichbleibend hohe Qualität."
                text3="Die Orthogon-Module bestehen in ihrer statischen Grundstruktur aus CLT-Massivholzplatten (CLT = Cross Laminated Timber).
                Der Aufbau der CLT-Massivholzplatten besteht aus mindestens drei Lagen kreuzweise verklebter Einschichtplatten. Die Verklebung erfolgt mit formaldehydfreien Klebstoffen."
            />

            <Whitecontent title="ORTHOGON"
                text1="Die Nutzung des patentrechtlich geschützten Holzmodul-Baukastensystems basierend auf dem Grundmodul „Orthogon“, als Basis für die serielle Holzmodulplanung, wird von Architekt Holger Gurcke (Patentinhaber) der NOVIVU Ltd., basierend auf vertraglicher Vereinbarung, zur Verfügung gestellt."
                text2="Im Patentantrag ist das System „Orthogon“ mit folgenden geschützten Eigenschaften und Verwendungsmöglichkeiten beschrieben:"
                image={image13}
                
            />
            
         
 
            <Whitecontent title="Geschützte Eigenschaften und Verwendungsmöglichkeiten"
                text1="1. Holzmodule deren Länge die doppelte Breite beträgt."
                text2="2. Das Planungsraster resultierend aus den Modulmaßen."
                text3="3. Verwendungsmöglichkeiten:"
                text4="- Nutzung als Wohngebäude (EFH/RH/MFH) mit variablem standardisiertem"
                text5="- Anwendung für Hotel, Boardinghouse und Apartmenthäuser."
                text6="- Anwendung für Pflege/Tagespflege/Betreutes Wohnen-Objekte."
                text7="- Anwendung für Flüchtlingsunterkünfte."
                text8="- Anwendung für Mikrohäuser."
            />
            <Whitecontent title=""
                text1="Dadurch dass, das Seitenverhältnis der Breite zur Länge 1 zu 2 beträgt, wird ermöglicht, die Module in anderen Geschossen um 90° zu drehen, ohne das Planungsraster zu verlassen."
                text2="Die Konstruktion des Modulkorpus erfolgt aus kreuzweise verleimten Einschichtplatten, was eine automatisierte Fertigung ermöglicht. "
                text3="Das gewählte Planungsraster für die Module von 3,26m auf 6,52m wurde sorgfältig ausgewählt, um maximale Kombinationsmöglichkeiten für unterschiedliche Nutzungen zu gewährleisten."
                text4="Bei Gebäuden mit mehr als 3 Geschossen wird die Modulwandstärke im Erdgeschoss um 2cm erhöht, wobei die vorgesehene Schalenfuge von 5cm dies ermöglicht, ohne das Planungsraster oder die Innenmaße zu verändern."
                text5="Auf der Basis des Grundmoduls ORTHOGON wurden Module mit unterschiedlichem „Innenleben“ (Untertypen) entwickelt die in Kombination auf bestimmte Nutzungen abgestimmt sind."
            />
            <Whitecontent title="Auf der Basis von ORTHOGON sind Modul-Untertypen für folgende Nutzungen entwickelt:"
                text1="- Einfamilienhaus (EFH)"
                text2="- Doppelhaus (DHS)"
                text3="- Reihenmittelhaus (RMH)"
                text4="- Mehrfamilienhaus (MFH)"
                text5="- Hotel (HO)"
                text6="- Boardinghouse (BHS)"
                text7="- Pflegeeinrichtung (PFG)"
                text8="- Betreutes Wohnen (BW)"
                text9="Dabei kommen für die Nutzungen EFH, DHS, RMH und MFH identische Modul-Untertypen zum Einsatz.
                Ebenso identische Modul-Untertypen für die Nutzungen BHS, PFG, und BW (siehe auch Modul-Untertypen-Liste)."


            />
            <Whitecontent title="Moduluntertypen auf Basis des Grundmoduls ORTHOGON:"
                text1="Für EFH, DH und RH:"
                image={image4}

            />

            <Container>
                <Row className="center-content">
                    <Col className="mx-1">
                        <ImageboardResize image={image5} text="Beispiel EFH-Modul-Modell" />
                    </Col>
                    <Col className="mx-1">
                        <ImageboardResize image={image6} text="EFH Animation" />
                    </Col>
                    <Col className="mx-1">
                        <ImageboardResize image={image7} text="Beispiel Planung EG Wohngebäude als Modul-Modell" />
                    </Col>
                </Row>
            </Container>

            <Whitecontent title="Für Hotel, Boardinghaus und Pflegeeinrichtungen"
                image={image8}
            />
            <Container>
                <Row className="center-content">
                    <Col className="mx-1">
                        <ImageboardResize image={image9} text="Modul-Modell Pflegezimmer beidseitig an Mittelflur" />
                    </Col>
                    <Col className="mx-1">
                        <ImageboardResize image={image10} text="Beispiel Pflegezimmer (Modul M11 als Animation)" />
                    </Col>

                </Row>
            </Container>

            <Whitecontent title="Propositum"
                text1="Mit einer beschränkten Anzahl an Modulen eine maximale Anzahl an Bauaufgaben lösen!" />

            <Container>
                <Row className="center-content">
                    <Col className="mx-1">
                        <ImageboardResize image={image1} text="Beispiel Wohnen (9WE)" />
                    </Col>
                    <Col className="mx-1">
                        <ImageboardResize image={image2} text="Beispiel Pflegeeinrichtung" />
                    </Col>
                    <Col className="mx-1">
                        <ImageboardResize image={image11} text="Beispiel Apartmenthaus" />
                    </Col>
                    <Col className="mx-1">
                        <ImageboardResize image={image12} text="Beispiel Geschosswohnungsbau " />
                    </Col>
                </Row>
            </Container>



            <Whitecontent title=""
                text1="Die Platten verfügen aufgrund ihrer Bauweise über eine hohe Luftdichtheit. Zum Einsatz kommen Fichten- und/oder Kiefernholz. Es werden der Boden, die Wände und die Decke des jeweiligen Moduls sowie der sonstigen Räume aus CLT-Platten hergestellt. Die jeweiligen Dimensionen werden über die statischen Berechnungen sowie aus den Anforderungen des Brandschutzes ermittelt und dementsprechend eingebaut.                                                                          Die Moduleinheiten werden im Werk komplett montiert und ausgebaut. Durch den Einsatz der CLT-Platten entsteht eine stabile Raumzelle, die durch ihre Bauart für den Transport zur und für die Montage auf der Baustelle sehr gut geeignet sind."
            />

            <Container>
                <Row className="center-content">
                    
                    <Col className="mx-1">
                        <ImageboardResize image={image16} text="Das Orthogon-Grundmodul" />
                    </Col>
                    <Col className="mx-1">
                        <ImageboardResize image={image15} text="Das Orthogon Planungsraster" />
                    </Col>
                    <Col className="mx-1">
                        <ImageboardResize image={image14} text="ORTHOGON-Modulmodell" />
                    </Col>
                    <Col className="mx-1">
                        <ImageboardResize image={image17} text="Modulhülle aus kreuzweise verleimten Einschichtplatten" />
                    </Col>
                    <Col className="mx-1">
                        <ImageboardResize image={image18} text="Modulmodell Mikrohaus aus 4 Modulen" />
                    </Col>
                    <Col className="mx-1">
                        <ImageboardResize image={image19} text="Beispiel Mikrohaus (ca. 75qm" />
                    </Col>
                    <Col className="mx-1">
                        <ImageboardResize image={image20} text="Beispiel Planung EG Wohngebäude " />
                    </Col>
                    <Col className="mx-1">
                        <ImageboardResize image={image21} text="Beispiel Wohngebäude" />
                    </Col>
                    <Col className="mx-1">
                        <ImageboardResize image={image22} text="Pflegezimmer (Modul M11) beidseitig an Mittelflur" />
                    </Col>
                    <Col className="mx-1">
                        <ImageboardResize image={image23} text="Apartment (Modul M11+M12) (Animation)" />
                    </Col>

                </Row>
            </Container>
   

            <Row className="home-font mt-5">
                    <Col></Col>
                    <Col xs={10} md={10} lg={3} className="text-center center-content button-erst">
                        <p className="my-font-one">
                            <a href="/plattformbauweise" className="a-whitebg" style={{ fontSize: "25px" }}>Zur Plattform Bauweise

                                <img
                                    src={imgArrow}
                                    alt="Mirrored"
                                    style={{
                                        height: "25px",
                                        marginLeft: "10px",
                                        transform: "scaleX(-1)"
                                    }}
                                />
                            </a>
                        </p>
                    </Col>
                    <Col></Col>
                </Row>


            
            <Row className="mt-5">
                <Footer />
            </Row>



        </>
    );
}
export default Novivu;

