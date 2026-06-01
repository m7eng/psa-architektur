import Header from "./Header";
import Footer from "./Footer";
import Blackcontent from "./components/Blackcontent";
import Whitecontent from "./components/Whitecontent";
import Gallery from "./components/Gallery";
import MyButton from "./components/MyButton";

import einfam1 from "./assets/psacontent/modular/einfamilienhaeuser/1_efhmodulmodell.png";
import einfam2 from "./assets/psacontent/modular/einfamilienhaeuser/2_orthjogonmodell.png";
import einfam3 from "./assets/psacontent/modular/einfamilienhaeuser/3_mod1.jpg";
import einfam4 from "./assets/psacontent/modular/einfamilienhaeuser/4_nod2.jpg";
import einfam5 from "./assets/psacontent/modular/einfamilienhaeuser/5_md.jpg";

import mehrfam1 from "./assets/psacontent/modular/mehrfamilienhaeuser/1_bspgeschoss.png";
import mehrfam2 from "./assets/psacontent/modular/mehrfamilienhaeuser/2_wohnen9we.png";
import mehrfam3 from "./assets/psacontent/modular/mehrfamilienhaeuser/3_bspmod1.png";
import mehrfam4 from "./assets/psacontent/modular/mehrfamilienhaeuser/4_appartmentbsp.png";
import mehrfam5 from "./assets/psacontent/modular/mehrfamilienhaeuser/5_pflegebsp.png";
import mehrfam6 from "./assets/psacontent/modular/mehrfamilienhaeuser/6_planungegwghbd.png";
import mehrfam7 from "./assets/psacontent/modular/mehrfamilienhaeuser/7_bspplanungegwohn.png";
import mehrfam8 from "./assets/psacontent/modular/mehrfamilienhaeuser/8_bspwohnanimation.png";

import mikro1 from "./assets/psacontent/modular/mikrohaeuser/1_modellmikro.png";
import mikro2 from "./assets/psacontent/modular/mikrohaeuser/2_bspmikro.png";
import mikro3 from "./assets/psacontent/modular/mikrohaeuser/3_photo_2024-04-08_21-26-53 (3).jpg";
import mikro4 from "./assets/psacontent/modular/mikrohaeuser/4_photo_2024-04-08_21-26-53.jpg";
import mikro5 from "./assets/psacontent/modular/mikrohaeuser/5_apartmentmodul1112.png";

import hot1 from "./assets/psacontent/modular/sonderbauten/hotels/1_bsphotel.jpg";
import hot2 from "./assets/psacontent/modular/sonderbauten/hotels/2_modelpflegeam11.png";

import pflg1 from "./assets/psacontent/modular/sonderbauten/pflegeeinrichtungen/1_modelpflegeam11.png";
import pflg2 from "./assets/psacontent/modular/sonderbauten/pflegeeinrichtungen/2_modelpflege.png";
import pflg3 from "./assets/psacontent/modular/sonderbauten/pflegeeinrichtungen/3_pflegezimmerm11.png";
import pflg4 from "./assets/psacontent/modular/sonderbauten/pflegeeinrichtungen/4_bsparpartmenthaus.png";

const galleryEinfam = [einfam1, einfam2, einfam3, einfam4, einfam5];
const galleryMehrfam = [mehrfam1, mehrfam2, mehrfam3, mehrfam4, mehrfam5, mehrfam6, mehrfam7, mehrfam8];
const galleryMikro = [mikro1, mikro2, mikro3, mikro4, mikro5];
const galleryHotel = [hot1, hot2];
const galleryPflege = [pflg1, pflg2, pflg3, pflg4];

function Modularebauweise() {
    return (
        <>
            <Header />

            <Blackcontent
                title="Modulare Bauweise"
                text1="Bei der modularen Bauweise werden nicht nur Wände, sondern komplette Raummodule in einem Werk vorgefertigt. Diese Module werden so gestaltet, dass sie auf der Baustelle zu den gewünschten Nutzungseinheiten zusammengesetzt werden können."
                text2="Sie sind innen bereits zu bis zu 95 % fertiggestellt. Nach der Montage werden die Stoßstellen nachgearbeitet und gegebenenfalls Leitungen verbunden, während die Fassade vor Ort gefertigt wird. Es ist möglich, bis zu 5 Geschosse oder höher in Einzelzulassungen zu bauen."
            />

            <Whitecontent title="Einfamilienhäuser" />
            <Gallery images={galleryEinfam} />

            <Whitecontent title="Mehrfamilienhäuser" />
            <Gallery images={galleryMehrfam} />

            <Whitecontent title="Mikrohäuser" />
            <Gallery images={galleryMikro} />

            <Whitecontent title="Hotelösungen" />
            <Gallery images={galleryHotel} />

            <Whitecontent title="Pflegeeinrichtungen" />
            <Gallery images={galleryPflege} />

            <div style={{ display: "flex", justifyContent: "center", padding: "64px 0 80px" }}>
                <MyButton caption="Weiter zu Sanierung" link="/sanierung" />
            </div>

            <Footer />
        </>
    );
}
export default Modularebauweise;
