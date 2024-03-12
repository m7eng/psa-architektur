
import { Col, Offcanvas, Row, } from "react-bootstrap";
import "./Modularesbauen.css";
import Header from "./Header";
import Footer from "./Footer";
import mod1 from "./assets/psacontent/mod1.jpg"
import mod2 from "./assets/psacontent/mod2.jpg"
import mod3 from "./assets/psacontent/mod3.jpg"
import Imageboard from "./components/Imageboard";
import { useState } from "react";
import Myoffcanvas from "./components/Myoffcanvas";


function Modularesbauen() {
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
            <Row className="mt-5 mb-5">
                <Header />
            </Row>


            <Row className="center-content mx-5">
                <Col className="mx-2" onClick={() => handleShow("Erste Überschrift", "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Voluptatem debitis cupiditate tempora quisquam magni asperiores veniam eos beatae odit soluta, molestias quod tenetur optio fuga voluptas repellendus adipisci ad. Vel? Lorem ipsum, dolor sit amet consectetur adipisicing elit. Laboriosam perferendis facere labore quidem aspernatur blanditiis est, aut sequi, voluptate autem molestiae veniam dolorem dignissimos, incidunt pariatur officiis in quaerat enim!")}>
                    <Imageboard image={mod1} />
                </Col>
                <Col className="mx-2" onClick={() => handleShow("Zweite Überschrift", "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Voluptatem debitis cupiditate tempora quisquam magni asperiores veniam eos beatae odit soluta, molestias quod tenetur optio fuga voluptas repellendus adipisci ad. Vel? Lorem ipsum, dolor sit amet consectetur adipisicing elit. Laboriosam perferendis facere labore quidem aspernatur blanditiis est, aut sequi, voluptate autem molestiae veniam dolorem dignissimos, incidunt pariatur officiis in quaerat enim!")}>
                    <Imageboard image={mod2} />
                </Col>
                <Col className="mx-2" onClick={() => handleShow("Dritte Überschrift", "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Voluptatem debitis cupiditate tempora quisquam magni asperiores veniam eos beatae odit soluta, molestias quod tenetur optio fuga voluptas repellendus adipisci ad. Vel? Lorem ipsum, dolor sit amet consectetur adipisicing elit. Laboriosam perferendis facere labore quidem aspernatur blanditiis est, aut sequi, voluptate autem molestiae veniam dolorem dignissimos, incidunt pariatur officiis in quaerat enim!")}>
                    <Imageboard image={mod3} />
                </Col>
            </Row>

            <Row style={{ minHeight: "50vh" }}></Row>

            <Row className="mt-5">
                <Footer />
            </Row>


            <Offcanvas show={show} onHide={handleClose} placement="bottom" >
                <Offcanvas.Header>
                    <Offcanvas.Title className='my-font-one'>{myHeading}</Offcanvas.Title>
                </Offcanvas.Header>
                <Offcanvas.Body className='my-font-two'>
                    <p className=" small-font-description">
                        {myText}
                    </p>
                </Offcanvas.Body>
            </Offcanvas>

        </>
    );
}
export default Modularesbauen;
