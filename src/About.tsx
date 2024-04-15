
import { Col, Row, } from "react-bootstrap";
import "./About.css";
import Header from "./Header";
import Footer from "./Footer";
import Aboutcard from "./components/Aboutcard";
import Blackcontent from "./components/Blackcontent";
import avatar1 from "./assets/psacontent/holgergurcke.jpg";
import signature from "./assets/psacontent/signature.png"
import Whitecontent from "./components/Whitecontent";


function About() {

    return (
        <>

            <Header />


            <Row className="home-font">

                <Blackcontent title="Über mich" text1="Architekt aus Profession, mit Erfahrungen im Projektmanagement auf der Auftraggeber und Auftragnehmerseite sowie im öffentlichen Dienst. Erfahrungen im Vertrieb von Wohnimmobilien. Lösungsorientiert und sachbezozen denkend. Fähig auch komplexe und schwierige Sachverhalte schnell zu erfassen, fachlich präzise zu beschreiben und vor Publikum zu präsentietren." />
                <Col xs={8} md={8} className="aboutcard  mb-2 mt-4">
                    <Aboutcard name="Holger Gurcke" cv1="Geschäftsführer Architekturbüro PSA" avatar={avatar1} />
                </Col>

            </Row>


            <Row className="">
                <Whitecontent title="Meine Maxime" smallimage={signature}
                    text1="Emotionen..."
                    text2="...sind legitim. Jedoch muss ich in der Lage sein darüber zu herrschen. Ich will die sachliche Erfassung meiner Gedanken nicht dadurch erschweren, dass ich mit unkontrollierten Emotionen Barrieren aufbaue."
                    text3="Zielorientiert denken und reden..."
                    text4="Zielorientiert heißt, es geht nicht nur darum meine Gedanken mitzuteilen, sondern sie so dazulegen, dass der Andere folgen kann. Dazu gebe ich mir Mühe in dem ich mich vorbereite, um meine Gedanken zu ordnen."
                    text5="Achtung und Respekt..."
                    text6="Ich zolle meinem Vorredner dadurch Respekt, dass ich zunächst den Kern seines Gedankens wiederhole, um sicherzustellen, dass ich den Vorredner richtig verstanden habe.
                    Erst dann nehme ich darauf Bezug. Ein neuer Gedanke wird erst dann ins Gespräch gebracht, wenn der vorherige abgeschlossen und als Ergebnis festgehalten wurde."
                    text7="Vertrauen und Vertrauen bilden..."
                    text8="In der offenen Diskussion verhalte ich mich aufrichtig und geradlinig. Um der Wahrheit und Liebe willen ist auch ehrlich begründete Kritik nicht auszuschließen. Persönliche Kritik gehört nicht in den offenen Diskurs, sondern ins persönliche Gespräch.
                    Vertrauen bildend ist z.B. keine Behauptungen und Meinungen ohne die Angabe von Quellen zu äußern. Noch besser wäre es die Quellen verfügbar zu haben."
                    text9="Echt und ehrlich..."
                    text10="ich lebe die Werte eines ehrbaren Christusnachfolgers und verhalte mich deshalb fair und ehrlich gegen über meinen Dialogpartnern. Ich respektiere unterschiedliche Meinungen die nachvollziehbar dargelegt werden. Ich akzeptiere sie in der Erkenntnis, dass wir die Wahrheit möglicher Weise noch nicht vollständig erfassen können."
                />
               
            </Row>

            <Row className="">
                <Whitecontent title="Letzte Austellung" text1="In meiner Funktion war mein Schwerpunkt die Entwicklung und Optimierung von elementierten Systemgebäuden. Dabei hatte ich planungsrechtliche Belange im Blick und entschied frühzeitig über wesentliche konstruktive Ausführungswege bis hin zum Detail unter Bauablauf- und Kosten-Aspekten und steuerte dazu externe Architekten, Fachingenieure und Gutachter." />
            </Row>

            <Row className="home-font mt-5 ">
                <Col></Col>
                <Col xs={10} md={5} className="text-justify center-content">
                    <p className="my-font-one">
                        <a href="/kontakt" className="a-whitebg" style={{ fontSize: "25px" }}>Nehmen Sie jetzt Kontakt mit mir auf</a>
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
