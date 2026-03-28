import { useState } from 'react';
import { Col, Container, Row } from "react-bootstrap";
import "./Impressum.css"

import Header from "./Header";

import Footer from './Footer';

function Impressum() {

    const [index, setIndex] = useState(0);

    const handleSelect = (selectedIndex: number) => {
        setIndex(selectedIndex);
    };
    return (
        <>
            <Container fluid>
                <Row className="mt-5 mb-5">
                    <Header />
                </Row>

                <Row className='m-5  home-font'>
                    <span className='impressum-font-one impressum-big-font'>Impressum</span>
                    <span className='impressum-small-font'>Angaben gemäß § 5 TMG</span>
                    <p> </p>
                    <span>Architekturbüro PSA</span>
                    <span>Projektentwicklung, Sanierung, Architektur</span>
                    <span>Lindenstraße 14</span>
                    <span>96163 Gundelsheim</span>

                    <span>USt-IdNr: xxxxx</span>
                    <p></p>
                    <span className='impressum-font-one'>Geschäftsführer und Verantwortlich für den Inhalt:</span>
                    <p> </p>
                    <span>Name: Holger Gurcke</span>
                    <span>E-Mail: Architektur@BueroPSA.org</span>
                    <p></p>

                    <Row className='text-justify'>
                        <span className='impressum-font-one impressum-big-font'>Haftungsausschluss</span>
                        <p></p>
                        <span className='impressum-font-one'>Haftung für Inhalte</span>
                        <p>
                            Die Inhalte unserer Seiten wurden mit größter Sorgfalt erstellt. Für die Richtigkeit, Vollständigkeit und Aktualität der Inhalte können wir jedoch keine Gewähr übernehmen. Als Diensteanbieter sind wir gemäß § 7 Abs.1 TMG für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 TMG sind wir als Diensteanbieter jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen. Verpflichtungen zur Entfernung oder Sperrung der Nutzung von Informationen nach den allgemeinen Gesetzen bleiben hiervon unberührt. Eine diesbezügliche Haftung ist jedoch erst ab dem Zeitpunkt der Kenntnis einer konkreten Rechtsverletzung möglich. Bei Bekanntwerden von entsprechenden Rechtsverletzungen werden wir diese Inhalte umgehend entfernen.
                        </p>
                        <span className='impressum-font-one'>Haftung für Links</span>
                        <p>
                            Unser Angebot enthält Links zu externen Webseiten Dritter, auf deren Inhalte wir keinen Einfluss haben. Deshalb können wir für diese fremden Inhalte auch keine Gewähr übernehmen. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber der Seiten verantwortlich. Die verlinkten Seiten wurden zum Zeitpunkt der Verlinkung auf mögliche Rechtsverstöße überprüft. Rechtswidrige Inhalte waren zum Zeitpunkt der Verlinkung nicht erkennbar. Eine permanente inhaltliche Kontrolle der verlinkten Seiten ist jedoch ohne konkrete Anhaltspunkte einer Rechtsverletzung nicht zumutbar. Bei Bekanntwerden von Rechtsverletzungen werden wir derartige Links umgehend entfernen.
                        </p>
                        <span className='impressum-font-one'>Urheberrecht</span>
                        <p>
                            Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem deutschen Urheberrecht. Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers. Downloads und Kopien dieser Seite sind nur für den privaten, nicht kommerziellen Gebrauch gestattet. Soweit die Inhalte auf dieser Seite nicht vom Betreiber erstellt wurden, werden die Urheberrechte Dritter beachtet. Insbesondere werden Inhalte Dritter als solche gekennzeichnet. Sollten Sie trotzdem auf eine Urheberrechtsverletzung aufmerksam werden, bitten wir um einen entsprechenden Hinweis. Bei Bekanntwerden von Rechtsverletzungen werden wir derartige Inhalte umgehend entfernen.
                        </p>
                        <span className='impressum-font-one'>Datenschutzerklärung für Google Analytics</span>
                        <p>
                            Unsere Webseite verwendet Google Analytics, einen Webanalysedienst der Google Inc., 1600 Amphitheatre Parkway, Mountain View, CA 94043, USA („Google“). Google Analytics verwendet sogenannte „Cookies“, das sind Textdateien, die auf deinem Computer gespeichert werden und eine Analyse der Benutzung der Webseite ermöglichen. Die durch das Cookie erzeugten Informationen über deine Benutzung dieser Webseite werden in der Regel an einen Server von Google in den USA übertragen und dort gespeichert.
                        </p>
                        <span className='impressum-font-one'>IP-Anonymisierung</span>
                        <p>
                            Wir haben auf dieser Webseite die IP-Anonymisierung aktiviert. Deine IP-Adresse wird innerhalb der Mitgliedstaaten der Europäischen Union oder in anderen Vertragsstaaten des Abkommens über den Europäischen Wirtschaftsraum gekürzt, bevor sie an die USA übertragen wird. Nur in Ausnahmefällen wird die volle IP-Adresse an einen Server von Google in den USA übertragen und dort gekürzt. Google wird diese Informationen benutzen, um deine Nutzung der Webseite auszuwerten, um Reports über die Webseitenaktivitäten zusammenzustellen und um weitere mit der Webseitennutzung und der Internetnutzung verbundene Dienstleistungen gegenüber dem Webseitenbetreiber zu erbringen.
                        </p>
                        <span className='impressum-font-one'>Widerspruch gegen Datenerfassung</span>
                        <p>
                            Du kannst die Speicherung der Cookies durch eine entsprechende Einstellung deiner Browser-Software verhindern. Allerdings kann es sein, dass du in diesem Fall gegebenenfalls nicht sämtliche Funktionen dieser Webseite vollumfänglich nutzen kannst. Du kannst darüber hinaus die Erfassung der durch das Cookie erzeugten und auf deine Nutzung der Webseite bezogenen Daten (inkl. deiner IP-Adresse) an Google sowie die Verarbeitung dieser Daten durch Google verhindern, indem du das unter dem folgenden Link verfügbare Browser-Plugin herunterlädst und installierst: https://tools.google.com/dlpage/gaoptout?hl=de.
                        </p>
                        <span className='impressum-font-one'>Datenverarbeitung im Auftrag</span>
                        <p>
                            Wir haben mit Google einen Vertrag zur Auftragsdatenverarbeitung abgeschlossen und setzen die strengen Vorgaben der deutschen Datenschutzbehörden bei der Nutzung von Google Analytics vollständig um.
                        </p>
                        <span className='impressum-font-one'>Speicherdauer</span>
                        <p>
                            Daten auf Nutzer- und Ereignisebene, die mit Cookies, Nutzerkennungen (z. B. User ID) oder Werbe-IDs verknüpft sind, werden nach 14 Monaten anonymisiert oder gelöscht.
                        </p>
                    </Row>
                    <Col></Col>
                </Row>

                <Row style={{ minHeight: "60vh" }}></Row>

                <Row className="mt-5 ">
                    <Footer />
                </Row>
            </Container >
        </>

    )
}
export default Impressum;