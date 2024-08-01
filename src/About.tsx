
import { Col, Row, } from "react-bootstrap";
import "./About.css";
import Header from "./Header";
import Footer from "./Footer";
import Aboutcard from "./components/Aboutcard";
import Blackcontent from "./components/Blackcontent";
import avatar1 from "./assets/psacontent/holgergurcke.jpg";
import signature from "./assets/psacontent/signature.png"
import Whitecontent from "./components/Whitecontent";
import imgArrow from "./assets/arrow.png";
import imgProjekt from "./assets/project.png";
import imgSanierung from "./assets/sanierung.png";
import imgArchitektur from "./assets/architektur.png";
import AltWhitecontent from "./components/AltWhitecontent";
function About() {

    return (
        <>

            <Header />
            <Row className="home-font">

                <Blackcontent title="Das Büro PSA..."
                    text1="…entwickelt innovative, modulare  und/oder elementierte Wohn- und Nutzungskonzepte."
                    text2="…entwickelt Sanierungskonzepte für den Wohnungsbestand."
                    text3="…immer mit einem hohen Anspruch an die Architektur in der Außenwirkung als auch in der Raumwirkung innen." />


            </Row>

            <AltWhitecontent title="Projekt Entwicklung" text1="Das Büro PSA ist auf die umfassende Entwicklung von Bauprojekten spezialisiert. Es bietet individuelle Konzepterstellung, detaillierte Planungsprozesse und eine nahtlose Umsetzung. Mit Fokus auf nachhaltige und innovative Lösungen werden Ihre Ideen in einzigartige, funktionale und ästhetisch ansprechende Bauwerke transformiert." image={imgProjekt} />
            <AltWhitecontent title="Sanierung" text1="Das Büro PSA bietet umfassende Sanierungsdienstleistungen, die darauf abzielen, den Wert und die Lebensdauer bestehender Bauten zu steigern. Dabei werden modernste Technologien und Materialien eingesetzt, um Energieeffizienz, Funktionalität und Ästhetik zu verbessern, während gleichzeitig der historische Charakter und die Strukturintegrität bewahrt wird." image={imgSanierung} />
            <AltWhitecontent title="Architektur" text1="Es wird aufzukunftsweisende Konzepte gesetzt, um den Anforderungen moderner Bauvorhaben gerecht zu werden. Die Expertise erstreckt sich über modulare Bauweise, elementiertes Bauen und Plattformbauweise, mit denen  Flexibilität, Effizienz und Nachhaltigkeit in unsere Projekte integriert werden." image={imgArchitektur} />
            <Whitecontent title="Der Gründer und Geschäftsführer" text1="Architekt aus Profession, mit Erfahrungen im Projektmanagement auf der Auftraggeber und Auftragnehmerseite sowie im öffentlichen Dienst. Erfahrungen im Vertrieb von Wohnimmobilien. Lösungsorientiert und sachbezozen denkend. Fähig auch komplexe und schwierige Sachverhalte schnell zu erfassen, fachlich präzise zu beschreiben und vor Publikum zu präsentietren." />
            <Col xs={8} md={8} className="aboutcard  mb-2 mt-4">
                <Aboutcard name="Holger Gurcke" cv1="Geschäftsführer PSA" avatar={avatar1} />
            </Col>



            <Whitecontent title="Meine berufliche Laufbahn..."
                text1="... begann ich 1986 mit der Sanierung von Bestandswohnungen aus den Baujahren zwischen 1900 und 1960. Als Projektleiter der größten Wohnungsbaugesellschaft NRW’s habe ich in 6,5 Jahren auf der Auftraggeberseite etwa 2000 Einheiten saniert."
                text2="Nach dieser Zeit und der Reflexion der Bauweisen wurde mir bewusst, dass es wenig grundlegende Innovationen
                gab. Daher entschied ich mich 1994, ein Architekturbüro zu gründen, um andere Wege zu gehen. Mit einem
                Fokus auf elementierte Bauweisen, speziell im Holzrahmenbau, begann ich innovative Planungen umzusetzen."
                text3="Nachdem ich feststellte, dass die klassische Holzrahmen-Bauweise keinen ernsthaften Wettbewerb darstellte,
                wandte ich mich der Blähtontafelbauweise zu, die bauphysikalisch risikoärmer und kostengünstiger war. Ich
                konnte erfolgreich Projekte vom Einfamilienhaus bis zum Geschosswohnungsbau in elementierter Bauweise
                realisieren."
                text4="Die Einführung von Mautgebühren erschwerte jedoch den Transport und drängte diese Bauweise aus dem Markt.
                Dennoch setzte ich in einem Projekt erstmals komplett vorgefertigte Sanitärzellen ein, was den Weg zum
                modularen Bauen ebnete."
                text5="Mit der Chance, eine Projektentwicklungsabteilung in Bayern aufzubauen, konnte ich modulare Planungsansätze
                in großen Projekten vorantreiben. Später arbeitete ich eng mit einem Modulhersteller zusammen, um
                ausschließlich modular in Holz zu planen."
                text6="Diese Erfahrungen führten zur Entwicklung des patentierten Holzmodul-Baukastensystems „Orthogon“. Nun, als
                Geschäftsführer von „NOVIVU“, stelle ich das Patent gegen Lizenzgebühr zur Verfügung, um bundesweit
                Projekte zu realisieren."
                text7="Aktuell entwickle ich im Rahmen meines Planungsbüros mehrere Projekte auf Basis von „Orthogon“ und kläre
                das Baurecht. Zudem erwäge ich den Aufbau einer eigenen Fertigung, um flexibler reagieren zu können."
                text8="Derzeit suche ich Investoren, um „NOVIVU“ geschäftsfähig zu machen und die Pläne in die Realisierung zu
                bringen, wobei qualifiziertes Personal für die technische und kaufmännische Leitung bereits abrufbereit steht."
                text9="Aufgestellt 03.05.2024"
                text10="Architekt Holger Gurcke"
            />



            <Whitecontent title="Meine Maxime" smallimage={signature}
                text1="Zielorientiert denken und reden..."
                text2="Zielorientiert heißt, es geht nicht nur darum meine Gedanken mitzuteilen, sondern sie so dazulegen, dass der Andere folgen kann. Dazu gebe ich mir Mühe in dem ich mich vorbereite, um meine Gedanken zu ordnen."

                text3="Achtung und Respekt..."
                text4="Ich zolle meinem Vorredner dadurch Respekt, dass ich zunächst den Kern seines Gedankens wiederhole, um sicherzustellen, dass ich den Vorredner richtig verstanden habe.
                    Erst dann nehme ich darauf Bezug. Ein neuer Gedanke wird erst dann ins Gespräch gebracht, wenn der vorherige abgeschlossen und als Ergebnis festgehalten wurde."

                text5="Vertrauen und Vertrauen bilden..."
                text6="In der offenen Diskussion verhalte ich mich aufrichtig und geradlinig. Um der Wahrheit und Liebe willen ist auch ehrlich begründete Kritik nicht auszuschließen. Persönliche Kritik gehört nicht in den offenen Diskurs, sondern ins persönliche Gespräch.
                    Vertrauen bildend ist z.B. keine Behauptungen und Meinungen ohne die Angabe von Quellen zu äußern. Noch besser wäre es die Quellen verfügbar zu haben."

                text7="Emotionen..."
                text8="...sind legitim. Jedoch muss ich in der Lage sein darüber zu herrschen. Ich will die sachliche Erfassung meiner Gedanken nicht dadurch erschweren, dass ich mit unkontrollierten Emotionen Barrieren aufbaue."

                text9="Echt und ehrlich..."
                text10="ich lebe die Werte eines ehrbaren Kaufmanns und Christusnachfolgers und verhalte mich deshalb fair und ehrlich gegenüber meinen Dialogpartnern. Ich respektiere unterschiedliche Meinungen die nachvollziehbar dargelegt werden. Ich akzeptiere sie in der Erkenntnis, dass wir die Wahrheit möglicher Weise noch nicht vollständig erfassen können."
            />

            

            <Row className="home-font mt-5">
                <Col></Col>
                <Col xs={10} md={10} lg={3} className="text-center center-content button-erst">
                    <p className="my-font-one">
                        <a href="/novivu" className="a-whitebg" style={{ fontSize: "25px" }}> Über Novivu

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
export default About;
