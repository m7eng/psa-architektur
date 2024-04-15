import { useState } from "react";
import {
  Button,
  Card,
  Carousel,
  Col,
  Container,
  Nav,
  NavDropdown,
  Navbar,
  Row,
} from "react-bootstrap";
import "./Datenschutz.css";
import psalogo from "./assets/logo.png";
import Header from "./Header";
import imgArch1 from "./assets/1.png";
import imgArch2 from "./assets/2.png";
import imgArch3 from "./assets/3.png";
import imgArch4 from "./assets/4.png";
import Image from "react-bootstrap/Image";
import Footer from "./Footer";

function Datenschutz() {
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

        <Row className="center-content  home-font text-justify" style={{maxWidth:"900px"}}>
          <Row className="impressum-big-font" style={{ fontWeight: "600" }}>Datenschutzerklärung</Row>
          <Row>
            <span className="impressum-font-one impressum-big-font ">
              Maßgebliche Rechtsgrundlagen
            </span>
            <p>
              Maßgebliche Rechtsgrundlagen nach der DSGVO: Im Folgenden erhalten
              Sie eine Übersicht der Rechtsgrundlagen der DSGVO, auf deren Basis
              wir personenbezogene Daten verarbeiten. Bitte nehmen Sie zur
              Kenntnis, dass neben den Regelungen der DSGVO nationale
              Datenschutzvorgaben in Ihrem bzw. unserem Wohn- oder Sitzland
              gelten können. Sollten ferner im Einzelfall speziellere
              Rechtsgrundlagen maßgeblich sein, teilen wir Ihnen diese in der
              Datenschutzerklärung mit.
            </p>
            <p>
              Einwilligung (Art. 6 Abs. 1 S. 1 lit. a) DSGVO) - Die betroffene
              Person hat ihre Einwilligung in die Verarbeitung der sie
              betreffenden personenbezogenen Daten für einen spezifischen Zweck
              oder mehrere bestimmte Zwecke gegeben. Vertragserfüllung und
              vorvertragliche Anfragen (Art. 6 Abs. 1 S. 1 lit. b) DSGVO) - Die
              Verarbeitung ist für die Erfüllung eines Vertrags, dessen
              Vertragspartei die betroffene Person ist, oder zur Durchführung
              vorvertraglicher Maßnahmen erforderlich, die auf Anfrage der
              betroffenen Person erfolgen. Rechtliche Verpflichtung (Art. 6 Abs.
              1 S. 1 lit. c) DSGVO) - Die Verarbeitung ist zur Erfüllung einer
              rechtlichen Verpflichtung erforderlich, der der Verantwortliche
              unterliegt. Berechtigte Interessen (Art. 6 Abs. 1 S. 1 lit. f)
              DSGVO) - Die Verarbeitung ist zur Wahrung der berechtigten
              Interessen des Verantwortlichen oder eines Dritten erforderlich,
              sofern nicht die Interessen oder Grundrechte und Grundfreiheiten
              der betroffenen Person, die den Schutz personenbezogener Daten
              erfordern, überwiegen.
            </p>
            <p>
              Nationale Datenschutzregelungen in Deutschland: Zusätzlich zu den
              Datenschutzregelungen der DSGVO gelten nationale Regelungen zum
              Datenschutz in Deutschland. Hierzu gehört insbesondere das Gesetz
              zum Schutz vor Missbrauch personenbezogener Daten bei der
              Datenverarbeitung (Bundesdatenschutzgesetz – BDSG). Das BDSG
              enthält insbesondere Spezialregelungen zum Recht auf Auskunft, zum
              Recht auf Löschung, zum Widerspruchsrecht, zur Verarbeitung
              besonderer Kategorien personenbezogener Daten, zur Verarbeitung
              für andere Zwecke und zur Übermittlung sowie automatisierten
              Entscheidungsfindung im Einzelfall einschließlich Profiling.
              Ferner können Landesdatenschutzgesetze der einzelnen Bundesländer
              zur Anwendung gelangen.
            </p>
            <p>
              Hinweis auf Geltung DSGVO und Schweizer DSG: Diese
              Datenschutzhinweise dienen sowohl der Informationserteilung nach
              dem schweizerischen Bundesgesetz über den Datenschutz (Schweizer
              DSG) als auch nach der Datenschutzgrundverordnung (DSGVO). Aus
              diesem Grund bitten wir Sie zu beachten, dass aufgrund der
              breiteren räumlichen Anwendung und Verständlichkeit die Begriffe
              der DSGVO verwendet werden. Insbesondere statt der im Schweizer
              DSG verwendeten Begriffe „Bearbeitung" von „Personendaten",
              "überwiegendes Interesse" und "besonders schützenswerte
              Personendaten" werden die in der DSGVO verwendeten Begriffe
              „Verarbeitung" von „personenbezogenen Daten" sowie "berechtigtes
              Interesse" und "besondere Kategorien von Daten" verwendet. Die
              gesetzliche Bedeutung der Begriffe wird jedoch im Rahmen der
              Geltung des Schweizer DSG weiterhin nach dem Schweizer DSG
              bestimmt.
            </p>
            <p></p>
            <span className="impressum-font-one">Sicherheitsmaßnahmen</span>
            <p>
              Wir treffen nach Maßgabe der gesetzlichen Vorgaben unter
              Berücksichtigung des Stands der Technik, der
              Implementierungskosten und der Art, des Umfangs, der Umstände und
              der Zwecke der Verarbeitung sowie der unterschiedlichen
              Eintrittswahrscheinlichkeiten und des Ausmaßes der Bedrohung der
              Rechte und Freiheiten natürlicher Personen geeignete technische
              und organisatorische Maßnahmen, um ein dem Risiko angemessenes
              Schutzniveau zu gewährleisten.
            </p>
            <p>
              Zu den Maßnahmen gehören insbesondere die Sicherung der
              Vertraulichkeit, Integrität und Verfügbarkeit von Daten durch
              Kontrolle des physischen und elektronischen Zugangs zu den Daten
              als auch des sie betreffenden Zugriffs, der Eingabe, der
              Weitergabe, der Sicherung der Verfügbarkeit und ihrer Trennung.
              Des Weiteren haben wir Verfahren eingerichtet, die eine
              Wahrnehmung von Betroffenenrechten, die Löschung von Daten und
              Reaktionen auf die Gefährdung der Daten gewährleisten. Ferner
              berücksichtigen wir den Schutz personenbezogener Daten bereits bei
              der Entwicklung bzw. Auswahl von Hardware, Software sowie
              Verfahren entsprechend dem Prinzip des Datenschutzes, durch
              Technikgestaltung und durch datenschutzfreundliche
              Voreinstellungen.
            </p>
            <span className="impressum-font-one">
              Übermittlung von personenbezogenen Datens
            </span>
            <p>
              Im Rahmen unserer Verarbeitung von personenbezogenen Daten kommt
              es vor, dass die Daten an andere Stellen, Unternehmen, rechtlich
              selbstständige Organisationseinheiten oder Personen übermittelt
              oder sie ihnen gegenüber offengelegt werden. Zu den Empfängern
              dieser Daten können z. B. mit IT-Aufgaben beauftragte
              Dienstleister oder Anbieter von Diensten und Inhalten, die in eine
              Webseite eingebunden werden, gehören. In solchen Fällen beachten
              wir die gesetzlichen Vorgaben und schließen insbesondere
              entsprechende Verträge bzw. Vereinbarungen, die dem Schutz Ihrer
              Daten dienen, mit den Empfängern Ihrer Daten ab. Internationale
              Datentransfers
            </p>
            <p>
              Datenverarbeitung in Drittländern: Sofern wir Daten in einem
              Drittland (d. h., außerhalb der Europäischen Union (EU), des
              Europäischen Wirtschaftsraums (EWR)) verarbeiten oder die
              Verarbeitung im Rahmen der Inanspruchnahme von Diensten Dritter
              oder der Offenlegung bzw. Übermittlung von Daten an andere
              Personen, Stellen oder Unternehmen stattfindet, erfolgt dies nur
              im Einklang mit den gesetzlichen Vorgaben. Sofern das
              Datenschutzniveau in dem Drittland mittels eines
              Angemessenheitsbeschlusses anerkannt wurde (Art. 45 DSGVO), dient
              dieser als Grundlage des Datentransfers. Im Übrigen erfolgen
              Datentransfers nur dann, wenn das Datenschutzniveau anderweitig
              gesichert ist, insbesondere durch Standardvertragsklauseln (Art.
              46 Abs. 2 lit. c) DSGVO), ausdrückliche Einwilligung oder im Fall
              vertraglicher oder gesetzlich erforderlicher Übermittlung (Art. 49
              Abs. 1 DSGVO). Im Übrigen teilen wir Ihnen die Grundlagen der
              Drittlandübermittlung bei den einzelnen Anbietern aus dem
              Drittland mit, wobei die Angemessenheitsbeschlüsse als Grundlagen
              vorrangig gelten. Informationen zu Drittlandtransfers und
              vorliegenden Angemessenheitsbeschlüssen können dem
              Informationsangebot der EU-Kommission entnommen werden:
              https://commission.europa.eu/law/law-topic/data-protection/international-dimension-data-protection_en?prefLang=de.
            </p>
            <p>
              EU-US Trans-Atlantic Data Privacy Framework: Im Rahmen des
              sogenannten „Data Privacy Framework" (DPF) hat die EU-Kommission
              das Datenschutzniveau ebenfalls für bestimmte Unternehmen aus den
              USA im Rahmen der Angemessenheitsbeschlusses vom 10.07.2023 als
              sicher anerkannt. Die Liste der zertifizierten Unternehmen als
              auch weitere Informationen zu dem DPF können Sie der Webseite des
              Handelsministeriums der USA unter
              https://www.dataprivacyframework.gov/ (in Englisch) entnehmen. Wir
              informieren Sie im Rahmen der Datenschutzhinweise, welche von uns
              eingesetzten Diensteanbieter unter dem Data Privacy Framework
              zertifiziert sind.
            </p>
            <span className="impressum-font-one">
              Rechte der betroffenen Personen
            </span>
            <p>
              Rechte der betroffenen Personen aus der DSGVO: Ihnen stehen als
              Betroffene nach der DSGVO verschiedene Rechte zu, die sich
              insbesondere aus Art. 15 bis 21 DSGVO ergeben:
            </p>
            <p>
              Widerspruchsrecht: Sie haben das Recht, aus Gründen, die sich aus
              Ihrer besonderen Situation ergeben, jederzeit gegen die
              Verarbeitung der Sie betreffenden personenbezogenen Daten, die
              aufgrund von Art. 6 Abs. 1 lit. e oder f DSGVO erfolgt,
              Widerspruch einzulegen; dies gilt auch für ein auf diese
              Bestimmungen gestütztes Profiling. Werden die Sie betreffenden
              personenbezogenen Daten verarbeitet, um Direktwerbung zu
              betreiben, haben Sie das Recht, jederzeit Widerspruch gegen die
              Verarbeitung der Sie betreffenden personenbezogenen Daten zum
              Zwecke derartiger Werbung einzulegen; dies gilt auch für das
              Profiling, soweit es mit solcher Direktwerbung in Verbindung
              steht. Widerrufsrecht bei Einwilligungen: Sie haben das Recht,
              erteilte Einwilligungen jederzeit zu widerrufen. Auskunftsrecht:
              Sie haben das Recht, eine Bestätigung darüber zu verlangen, ob
              betreffende Daten verarbeitet werden und auf Auskunft über diese
              Daten sowie auf weitere Informationen und Kopie der Daten
              entsprechend den gesetzlichen Vorgaben. Recht auf Berichtigung:
              Sie haben entsprechend den gesetzlichen Vorgaben das Recht, die
              Vervollständigung der Sie betreffenden Daten oder die Berichtigung
              der Sie betreffenden unrichtigen Daten zu verlangen. Recht auf
              Löschung und Einschränkung der Verarbeitung: Sie haben nach
              Maßgabe der gesetzlichen Vorgaben das Recht, zu verlangen, dass
              Sie betreffende Daten unverzüglich gelöscht werden, bzw.
              alternativ nach Maßgabe der gesetzlichen Vorgaben eine
              Einschränkung der Verarbeitung der Daten zu verlangen. Recht auf
              Datenübertragbarkeit: Sie haben das Recht, Sie betreffende Daten,
              die Sie uns bereitgestellt haben, nach Maßgabe der gesetzlichen
              Vorgaben in einem strukturierten, gängigen und maschinenlesbaren
              Format zu erhalten oder deren Übermittlung an einen anderen
              Verantwortlichen zu fordern. Beschwerde bei Aufsichtsbehörde: Sie
              haben unbeschadet eines anderweitigen verwaltungsrechtlichen oder
              gerichtlichen Rechtsbehelfs das Recht auf Beschwerde bei einer
              Aufsichtsbehörde, insbesondere in dem Mitgliedstaat ihres
              gewöhnlichen Aufenthaltsorts, ihres Arbeitsplatzes oder des Orts
              des mutmaßlichen Verstoßes, wenn Sie der Ansicht sind, dass die
              Verarbeitung der Sie betreffenden personenbezogenen Daten gegen
              die Vorgaben der DSGVO verstößt.
            </p>
            <span className="impressum-font-one">Einsatz von Cookies</span>
            <p>
              Cookies sind kleine Textdateien, bzw. sonstige Speichervermerke,
              die Informationen auf Endgeräten speichern und Informationen aus
              den Endgeräten auslesen. Z. B. um den Login-Status in einem
              Nutzerkonto, einen Warenkorbinhalt in einem E-Shop, die
              aufgerufenen Inhalte oder verwendete Funktionen eines
              Onlineangebotes speichern. Cookies können ferner zu
              unterschiedlichen Zwecken eingesetzt werden, z. B. zu Zwecken der
              Funktionsfähigkeit, Sicherheit und Komfort von Onlineangeboten
              sowie der Erstellung von Analysen der Besucherströme.
            </p>
            <p>
              Hinweise zur Einwilligung: Wir setzen Cookies im Einklang mit den
              gesetzlichen Vorschriften ein. Daher holen wir von den Nutzern
              eine vorhergehende Einwilligung ein, außer wenn diese gesetzlich
              nicht gefordert ist. Eine Einwilligung ist insbesondere nicht
              notwendig, wenn das Speichern und das Auslesen der Informationen,
              also auch von Cookies, unbedingt erforderlich sind, um dem den
              Nutzern einen von ihnen ausdrücklich gewünschten Telemediendienst
              (also unser Onlineangebot) zur Verfügung zu stellen. Zu den
              unbedingt erforderlichen Cookies gehören in der Regel Cookies mit
              Funktionen, die der Anzeige und Lauffähigkeit des Onlineangebotes
              , dem Lastausgleich, der Sicherheit, der Speicherung der
              Präferenzen und Auswahlmöglichkeiten der Nutzer oder ähnlichen mit
              der Bereitstellung der Haupt- und Nebenfunktionen des von den
              Nutzern angeforderten Onlineangebotes zusammenhängenden Zwecken
              dienen. Die widerrufliche Einwilligung wird gegenüber den Nutzern
              deutlich kommuniziert und enthält die Informationen zu der
              jeweiligen Cookie-Nutzung.
            </p>
            <p>
              Speicherdauer: Im Hinblick auf die Speicherdauer werden die
              folgenden Arten von Cookies unterschieden:
            </p>
            <p>
              Temporäre Cookies (auch: Session- oder Sitzungs-Cookies):
              Temporäre Cookies werden spätestens gelöscht, nachdem ein Nutzer
              ein Online-Angebot verlassen und sein Endgerät (z. B. Browser oder
              mobile Applikation) geschlossen hat. Permanente Cookies:
              Permanente Cookies bleiben auch nach dem Schließen des Endgerätes
              gespeichert. So können beispielsweise der Login-Status gespeichert
              oder bevorzugte Inhalte direkt angezeigt werden, wenn der Nutzer
              eine Website erneut besucht. Ebenso können die mit Hilfe von
              Cookies erhobenen Daten der Nutzer zur Reichweitenmessung
              verwendet werden. Sofern wir Nutzern keine expliziten Angaben zur
              Art und Speicherdauer von Cookies mitteilen (z. B. im Rahmen der
              Einholung der Einwilligung), sollten Nutzer davon ausgehen, dass
              Cookies permanent sind und die Speicherdauer bis zu zwei Jahre
              betragen kann.
            </p>
            <p>
              Allgemeine Hinweise zum Widerruf und Widerspruch (sog. "Opt-Out"):
            </p>
            <p>
              Nutzer können die von ihnen abgegebenen Einwilligungen jederzeit
              widerrufen und der Verarbeitung entsprechend den gesetzlichen
              Vorgaben widersprechen. Hierzu können Nutzer unter anderem die
              Verwendung von Cookies in den Einstellungen ihres Browsers
              einschränken (wobei dadurch auch die Funktionalität unseres
              Onlineangebotes eingeschränkt sein kann). Ein Widerspruch gegen
              die Verwendung von Cookies zu Online-Marketing-Zwecken kann auch
              über die Websites https://optout.aboutads.info und
              https://www.youronlinechoices.com/ erklärt werden.
            </p>
            <p>
              {" "}
              Rechtsgrundlagen: Berechtigte Interessen (Art. 6 Abs. 1 S. 1 lit.
              f) DSGVO). Einwilligung (Art. 6 Abs. 1 S. 1 lit. a) DSGVO).
            </p>
            <p>
              Weitere Hinweise zu Verarbeitungsprozessen, Verfahren und
              Diensten:
            </p>
            <p>
              Verarbeitung von Cookie-Daten auf Grundlage einer Einwilligung:
              Wir setzen eine Einwilligungs-Management-Lösung ein, bei der die
              Einwilligung der Nutzer zur Verwendung von Cookies oder zu den im
              Rahmen der Einwilligungs-Management-Lösung genannten Verfahren und
              Anbietern eingeholt wird. Dieses Verfahren dient der Einholung,
              Protokollierung, Verwaltung und dem Widerruf von Einwilligungen,
              insbesondere bezogen auf den Einsatz von Cookies und
              vergleichbaren Technologien, die zur Speicherung, zum Auslesen und
              zur Verarbeitung von Informationen auf den Endgeräten der Nutzer
              eingesetzt werden. Im Rahmen dieses Verfahrens werden die
              Einwilligungen der Nutzer für die Nutzung von Cookies und die
              damit verbundenen Verarbeitungen von Informationen, einschließlich
              der im Einwilligungs-Management-Verfahren genannten spezifischen
              Verarbeitungen und Anbieter, eingeholt. Die Nutzer haben zudem die
              Möglichkeit, ihre Einwilligungen zu verwalten und zu widerrufen.
              Die Einwilligungserklärungen werden gespeichert, um eine erneute
              Abfrage zu vermeiden und den Nachweis der Einwilligung gemäß der
              gesetzlichen Anforderungen führen zu können. Die Speicherung
              erfolgt serverseitig und/oder in einem Cookie (sogenanntes
              Opt-In-Cookie) oder mittels vergleichbarer Technologien, um die
              Einwilligung einem spezifischen Nutzer oder dessen Gerät zuordnen
              zu können. Sofern keine spezifischen Angaben zu den Anbietern von
              Einwilligungs-Management-Diensten vorliegen, gelten folgende
              allgemeine Hinweise: Die Dauer der Speicherung der Einwilligung
              beträgt bis zu zwei Jahre. Dabei wird ein pseudonymer
              Nutzer-Identifikator erstellt, der zusammen mit dem Zeitpunkt der
              Einwilligung, den Angaben zum Umfang der Einwilligung (z. B.
              betreffende Kategorien von Cookies und/oder Diensteanbieter) sowie
              Informationen über den Browser, das System und das verwendete
              Endgerät gespeichert wird; Rechtsgrundlagen: Einwilligung (Art. 6
              Abs. 1 S. 1 lit. a) DSGVO).
            </p>
            <span className="impressum-font-one">Geschäftliche Leistungen</span>
            <p>
              Wir verarbeiten Daten unserer Vertrags- und Geschäftspartner, z.
              B. Kunden und Interessenten (zusammenfassend bezeichnet als
              "Vertragspartner") im Rahmen von vertraglichen und vergleichbaren
              Rechtsverhältnissen sowie damit verbundenen Maßnahmen und im
              Rahmen der Kommunikation mit den Vertragspartnern (oder
              vorvertraglich), z. B., um Anfragen zu beantworten. Wir
              verarbeiten diese Daten, um unsere vertraglichen Verpflichtungen
              zu erfüllen. Dazu gehören insbesondere die Verpflichtungen zur
              Erbringung der vereinbarten Leistungen, etwaige
              Aktualisierungspflichten und Abhilfe bei Gewährleistungs- und
              sonstigen Leistungsstörungen. Darüber hinaus verarbeiten wir die
              Daten zur Wahrung unserer Rechte und zum Zwecke der mit diesen
              Pflichten verbundenen Verwaltungsaufgaben sowie der
              Unternehmensorganisation. Darüber hinaus verarbeiten wir die Daten
              auf Grundlage unserer berechtigten Interessen an einer
              ordnungsgemäßen und betriebswirtschaftlichen Geschäftsführung
              sowie an Sicherheitsmaßnahmen zum Schutz unserer Vertragspartner
              und unseres Geschäftsbetriebes vor Missbrauch, Gefährdung ihrer
              Daten, Geheimnisse, Informationen und Rechte (z. B. zur
              Beteiligung von Telekommunikations-, Transport- und sonstigen
              Hilfsdiensten sowie Subunternehmern, Banken, Steuer- und
              Rechtsberatern, Zahlungsdienstleistern oder Finanzbehörden). Im
              Rahmen des geltenden Rechts geben wir die Daten von
              Vertragspartnern nur insoweit an Dritte weiter, als dies für die
              vorgenannten Zwecke oder zur Erfüllung gesetzlicher Pflichten
              erforderlich ist. Über weitere Formen der Verarbeitung, z. B. zu
              Marketingzwecken, werden die Vertragspartner im Rahmen dieser
              Datenschutzerklärung informiert. Welche Daten für die vorgenannten
              Zwecke erforderlich sind, teilen wir den Vertragspartnern vor oder
              im Rahmen der Datenerhebung, z. B. in Onlineformularen, durch
              besondere Kennzeichnung (z. B. Farben) bzw. Symbole (z. B.
              Sternchen o.ä.), oder persönlich mit. Wir löschen die Daten nach
              Ablauf gesetzlicher Gewährleistungs- und vergleichbarer Pflichten,
              d. h., grundsätzlich nach Ablauf von 4 Jahren, es sei denn, dass
              die Daten in einem Kundenkonto gespeichert werden, z. B., solange
              sie aus gesetzlichen Gründen der Archivierung aufbewahrt werden
              müssen. Die gesetzliche Aufbewahrungsfrist beträgt bei
              steuerrechtlich relevanten Unterlagen sowie bei Handelsbüchern,
              Inventaren, Eröffnungsbilanzen, Jahresabschlüssen, die zum
              Verständnis dieser Unterlagen erforderlichen Arbeitsanweisungen
              und sonstigen Organisationsunterlagen und Buchungsbelegen zehn
              Jahre sowie bei empfangenen Handels- und Geschäftsbriefen und
              Wiedergaben der abgesandten Handels- und Geschäftsbriefe sechs
              Jahre. Die Frist beginnt mit Ablauf des Kalenderjahres, in dem die
              letzte Eintragung in das Buch gemacht, das Inventar, die
              Eröffnungsbilanz, der Jahresabschluss oder der Lagebericht
              aufgestellt, der Handels- oder Geschäftsbrief empfangen oder
              abgesandt worden oder der Buchungsbeleg entstanden ist, ferner die
              Aufzeichnung vorgenommen worden ist oder die sonstigen Unterlagen
              entstanden sind. Soweit wir zur Erbringung unserer Leistungen
              Drittanbieter oder Plattformen einsetzen, gelten im Verhältnis
              zwischen den Nutzern und den Anbietern die Geschäftsbedingungen
              und Datenschutzhinweise der jeweiligen Drittanbieter oder
              Plattformen. Verarbeitete Datenarten: Bestandsdaten (z. B. Namen,
              Adressen); Zahlungsdaten (z. B. Bankverbindungen, Rechnungen,
              Zahlungshistorie); Kontaktdaten (z. B. E-Mail, Telefonnummern);
              Vertragsdaten (z. .B. Vertragsgegenstand, Laufzeit,
              Kundenkategorie). Betroffene Personen: Interessenten. Geschäfts-
              und Vertragspartner. Zwecke der Verarbeitung: Erbringung
              vertraglicher Leistungen und Erfüllung vertraglicher Pflichten;
              Kontaktanfragen und Kommunikation; Büro- und
              Organisationsverfahren. Verwaltung und Beantwortung von Anfragen.
              Rechtsgrundlagen: Vertragserfüllung und vorvertragliche Anfragen
              (Art. 6 Abs. 1 S. 1 lit. b) DSGVO); Rechtliche Verpflichtung (Art.
              6 Abs. 1 S. 1 lit. c) DSGVO). Berechtigte Interessen (Art. 6 Abs.
              1 S. 1 lit. f) DSGVO).
            </p>
            <span className="impressum-font-one">
              Bereitstellung des Onlineangebotes und Webhosting
            </span>
            <p>
              Wir verarbeiten die Daten der Nutzer, um ihnen unsere
              Online-Dienste zur Verfügung stellen zu können. Zu diesem Zweck
              verarbeiten wir die IP-Adresse des Nutzers, die notwendig ist, um
              die Inhalte und Funktionen unserer Online-Dienste an den Browser
              oder das Endgerät der Nutzer zu übermitteln. Verarbeitete
              Datenarten: Nutzungsdaten (z. B. besuchte Webseiten, Interesse an
              Inhalten, Zugriffszeiten); Meta-, Kommunikations- und
              Verfahrensdaten (z. .B. IP-Adressen, Zeitangaben,
              Identifikationsnummern, Einwilligungsstatus). Betroffene Personen:
              Nutzer (z. .B. Webseitenbesucher, Nutzer von Onlinediensten).
              Zwecke der Verarbeitung: Bereitstellung unseres Onlineangebotes
              und Nutzerfreundlichkeit; Informationstechnische Infrastruktur
              (Betrieb und Bereitstellung von Informationssystemen und
              technischen Geräten (Computer, Server etc.).).
              Sicherheitsmaßnahmen. Rechtsgrundlagen: Berechtigte Interessen
              (Art. 6 Abs. 1 S. 1 lit. f) DSGVO).
            </p>
            <p>
              Weitere Hinweise zu Verarbeitungsprozessen, Verfahren und
              Diensten: Erhebung von Zugriffsdaten und Logfiles: Der Zugriff auf
              unser Onlineangebot wird in Form von so genannten
              "Server-Logfiles" protokolliert. Zu den Serverlogfiles können die
              Adresse und Name der abgerufenen Webseiten und Dateien, Datum und
              Uhrzeit des Abrufs, übertragene Datenmengen, Meldung über
              erfolgreichen Abruf, Browsertyp nebst Version, das Betriebssystem
              des Nutzers, Referrer URL (die zuvor besuchte Seite) und im
              Regelfall IP-Adressen und der anfragende Provider gehören. Die
              Serverlogfiles können zum einen zu Zwecken der Sicherheit
              eingesetzt werden, z. B., um eine Überlastung der Server zu
              vermeiden (insbesondere im Fall von missbräuchlichen Angriffen,
              sogenannten DDoS-Attacken) und zum anderen, um die Auslastung der
              Server und ihre Stabilität sicherzustellen; Rechtsgrundlagen:
              Berechtigte Interessen (Art. 6 Abs. 1 S. 1 lit. f) DSGVO).
              Löschung von Daten: Logfile-Informationen werden für die Dauer von
              maximal 30 Tagen gespeichert und danach gelöscht oder
              anonymisiert. Daten, deren weitere Aufbewahrung zu Beweiszwecken
              erforderlich ist, sind bis zur endgültigen Klärung des jeweiligen
              Vorfalls von der Löschung ausgenommen.
            </p>

            <span className="impressum-font-one">
              Kontakt- und Anfragenverwaltung
            </span>
            <p>
              Bei der Kontaktaufnahme mit uns (z. B. per Post, Kontaktformular,
              E-Mail, Telefon oder via soziale Medien) sowie im Rahmen bestehender
              Nutzer- und Geschäftsbeziehungen werden die Angaben der anfragenden
              Personen verarbeitet soweit dies zur Beantwortung der
              Kontaktanfragen und etwaiger angefragter Maßnahmen erforderlich ist.
              Verarbeitete Datenarten: Kontaktdaten (z. B. E-Mail,
              Telefonnummern); Inhaltsdaten (z. B. Eingaben in Onlineformularen);
              Nutzungsdaten (z. B. besuchte Webseiten, Interesse an Inhalten,
              Zugriffszeiten); Meta-, Kommunikations- und Verfahrensdaten (z. .B.
              IP-Adressen, Zeitangaben, Identifikationsnummern,
              Einwilligungsstatus). Betroffene Personen: Kommunikationspartner.
              Zwecke der Verarbeitung: Kontaktanfragen und Kommunikation;
              Verwaltung und Beantwortung von Anfragen; Feedback (z. B. Sammeln
              von Feedback via Online-Formular). Bereitstellung unseres
              Onlineangebotes und Nutzerfreundlichkeit. Rechtsgrundlagen:
              Berechtigte Interessen (Art. 6 Abs. 1 S. 1 lit. f) DSGVO).
              Vertragserfüllung und vorvertragliche Anfragen (Art. 6 Abs. 1 S. 1
              lit. b) DSGVO).
            </p>
            
            <span className="impressum-font-one">
              Weitere Hinweise zu Verarbeitungsprozessen, Verfahren und
              Diensten:
              </span>
            <p>
            Kontaktformular: Wenn Nutzer über unser Kontaktformular, E-Mail oder
            andere Kommunikationswege mit uns in Kontakt treten, verarbeiten wir
            die uns in diesem Zusammenhang mitgeteilten Daten zur Bearbeitung
            des mitgeteilten Anliegens; Rechtsgrundlagen: Vertragserfüllung und
            vorvertragliche Anfragen (Art. 6 Abs. 1 S. 1 lit. b) DSGVO),
            Berechtigte Interessen (Art. 6 Abs. 1 S. 1 lit. f) DSGVO).
            </p>
            <span className="impressum-font-one">
            <p>Plugins und eingebettete Funktionen sowie Inhalte</p>
            </span>
            <p>
              Wir binden in unser Onlineangebot Funktions- und Inhaltselemente
              ein, die von den Servern ihrer jeweiligen Anbieter (nachfolgend
              bezeichnet als "Drittanbieter") bezogen werden. Dabei kann es sich
              zum Beispiel um Grafiken, Videos oder Stadtpläne handeln
              (nachfolgend einheitlich bezeichnet als "Inhalte"). Die Einbindung
              setzt immer voraus, dass die Drittanbieter dieser Inhalte die
              IP-Adresse der Nutzer verarbeiten, da sie ohne die IP-Adresse die
              Inhalte nicht an deren Browser senden könnten. Die IP-Adresse ist
              damit für die Darstellung dieser Inhalte oder Funktionen
              erforderlich. Wir bemühen uns, nur solche Inhalte zu verwenden,
              deren jeweilige Anbieter die IP-Adresse lediglich zur Auslieferung
              der Inhalte verwenden. Drittanbieter können ferner sogenannte
              Pixel-Tags (unsichtbare Grafiken, auch als "Web Beacons"
              bezeichnet) für statistische oder Marketingzwecke verwenden. Durch
              die "Pixel-Tags" können Informationen, wie der Besucherverkehr auf
              den Seiten dieser Webseite, ausgewertet werden. Die pseudonymen
              Informationen können ferner in Cookies auf dem Gerät der Nutzer
              gespeichert werden und unter anderem technische Informationen zum
              Browser und zum Betriebssystem, zu verweisenden Webseiten, zur
              Besuchszeit sowie weitere Angaben zur Nutzung unseres
              Onlineangebotes enthalten als auch mit solchen Informationen aus
              anderen Quellen verbunden werden. Verarbeitete Datenarten:
              Nutzungsdaten (z. B. besuchte Webseiten, Interesse an Inhalten,
              Zugriffszeiten); Meta-, Kommunikations- und Verfahrensdaten (z.
              .B. IP-Adressen, Zeitangaben, Identifikationsnummern,
              Einwilligungsstatus). Betroffene Personen: Nutzer (z. .B.
              Webseitenbesucher, Nutzer von Onlinediensten). Zwecke der
              Verarbeitung: Bereitstellung unseres Onlineangebotes und
              Nutzerfreundlichkeit. Rechtsgrundlagen: Berechtigte Interessen
              (Art. 6 Abs. 1 S. 1 lit. f) DSGVO).
            </p>
            <p>
              Weitere Hinweise zu Verarbeitungsprozessen, Verfahren und
              Diensten: Google Fonts (Bezug vom Google Server): Bezug von
              Schriften (und Symbolen) zum Zwecke einer technisch sicheren,
              wartungsfreien und effizienten Nutzung von Schriften und Symbolen
              im Hinblick auf Aktualität und Ladezeiten, deren einheitliche
              Darstellung und Berücksichtigung möglicher lizenzrechtlicher
              Beschränkungen. Dem Anbieter der Schriftarten wird die IP-Adresse
              des Nutzers mitgeteilt, damit die Schriftarten im Browser des
              Nutzers zur Verfügung gestellt werden können. Darüber hinaus
              werden technische Daten (Spracheinstellungen, Bildschirmauflösung,
              Betriebssystem, verwendete Hardware) übermittelt, die für die
              Bereitstellung der Schriften in Abhängigkeit von den verwendeten
              Geräten und der technischen Umgebung notwendig sind. Diese Daten
              können auf einem Server des Anbieters der Schriftarten in den USA
              verarbeitet werden - Beim Besuch unseres Onlineangebotes senden
              die Browser der Nutzer ihre Browser HTTP-Anfragen an die Google
              Fonts Web API (d. h. eine Softwareschnittstelle für den Abruf der
              Schriftarten). Die Google Fonts Web API stellt den Nutzern die
              Cascading Style Sheets (CSS) von Google Fonts und danach die in
              der CCS angegebenen Schriftarten zur Verfügung. Zu diesen
              HTTP-Anfragen gehören (1) die vom jeweiligen Nutzer für den
              Zugriff auf das Internet verwendete IP-Adresse, (2) die
              angeforderte URL auf dem Google-Server und (3) die HTTP-Header,
              einschließlich des User-Agents, der die Browser- und
              Betriebssystemversionen der Websitebesucher beschreibt, sowie die
              Verweis-URL (d. h. die Webseite, auf der die Google-Schriftart
              angezeigt werden soll). IP-Adressen werden weder auf
              Google-Servern protokolliert noch gespeichert und sie werden nicht
              analysiert. Die Google Fonts Web API protokolliert Details der
              HTTP-Anfragen (angeforderte URL, User-Agent und Verweis-URL). Der
              Zugriff auf diese Daten ist eingeschränkt und streng kontrolliert.
              Die angeforderte URL identifiziert die Schriftfamilien, für die
              der Nutzer Schriftarten laden möchte. Diese Daten werden
              protokolliert, damit Google bestimmen kann, wie oft eine bestimmte
              Schriftfamilie angefordert wird. Bei der Google Fonts Web API muss
              der User-Agent die Schriftart anpassen, die für den jeweiligen
              Browsertyp generiert wird. Der User-Agent wird in erster Linie zum
              Debugging protokolliert und verwendet, um aggregierte
              Nutzungsstatistiken zu generieren, mit denen di<Col></Col>e Beliebtheit von
              Schriftfamilien gemessen wird. Diese zusammengefassten
              Nutzungsstatistiken werden auf der Seite „Analysen" von Google
              Fonts veröffentlicht. Schließlich wird die Verweis-URL
              protokolliert, sodass die Daten für die Wartung der Produktion
              verwendet und ein aggregierter Bericht zu den Top-Integrationen
              basierend auf der Anzahl der Schriftartenanfragen generiert werden
              kann. Google verwendet laut eigener Auskunft keine der von Google
              Fonts erfassten Informationen, um Profile von Endnutzern zu
              erstellen oder zielgerichtete Anzeigen zu schalten;
              Dienstanbieter: Google Ireland Limited, Gordon House, Barrow
              Street, Dublin 4, Irland; Rechtsgrundlagen: Berechtigte Interessen
              (Art. 6 Abs. 1 S. 1 lit. f) DSGVO); Website:
              https://fonts.google.com/; Datenschutzerklärung:
              https://policies.google.com/privacy; Grundlage Drittlandtransfers:
              Data Privacy Framework (DPF). Weitere Informationen:
              https://developers.google.com/fonts/faq/privacy?hl=de.
            </p>
          </Row>
          
        </Row>

        <Row className="mt-5">
          <Footer />
        </Row>
      </Container>
    </>
  );
}
export default Datenschutz;
