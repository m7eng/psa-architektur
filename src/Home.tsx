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
import "./Home.css";
import psalogo from "./assets/logo.png";
import Header from "./Header";
import imgArch1 from "./assets/1.png";
import imgArch2 from "./assets/2.png";
import imgArch3 from "./assets/3.png";
import imgProjekt from "./assets/project.png";
import imgSanierung from "./assets/sanierung.png";
import imgArchitektur from "./assets/architektur.png";
import Footer from "./Footer";
import Blackcontent from "./components/Blackcontent";
import Whitecontent from "./components/Whitecontent";

function Home() {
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

                <Row>
                    <Col></Col>
                    <Col xs={10} md={7} className="home-bg-dark ">
                        <Carousel activeIndex={index} onSelect={handleSelect}>
                            <Carousel.Item>
                                <img src={imgArch1} className="carousel-img " />
                                <Carousel.Caption className="carousel-text-bg">
                                    <h3 className="message-font-one">Projekt Entwicklung</h3>
                                    <p>
                                        Von der Vision zur Wirklichkeit
                                    </p>
                                </Carousel.Caption>
                            </Carousel.Item>

                            <Carousel.Item>
                                <img src={imgArch2} className="carousel-img " />
                                <Carousel.Caption className="carousel-text-bg">
                                    <h3 className="message-font-one">Sanierung</h3>
                                    <p>
                                        Verwandeln des Alten in Außergewöhnliches
                                    </p>
                                </Carousel.Caption>
                            </Carousel.Item>
                            <Carousel.Item>
                                <img src={imgArch3} className="carousel-img" />
                                <Carousel.Caption className="carousel-text-bg">
                                    <h3 className="message-font-one">Architektur</h3>
                                    <p>
                                        Gestalten Sie Zukunft mit Vision
                                    </p>
                                </Carousel.Caption>
                            </Carousel.Item>
                        </Carousel>
                    </Col>
                    <Col></Col>
                </Row>

                <Row className="home-font mt-5 ">
                    <Col></Col>
                    <Col xs={10} md={5} className="text-justify">
                        <p>
                            Lorem, ipsum dolor sit amet consectetur adipisicing elit.
                            Voluptatem debitis cupiditate tempora quisquam magni asperiores
                            veniam eos beatae odit soluta, molestias quod tenetur optio fuga
                            voluptas repellendus adipisci ad. Vel? Lorem ipsum, dolor sit amet
                            consectetur adipisicing elit. Laboriosam perferendis facere labore
                            quidem aspernatur blanditiis est, aut sequi, voluptate autem
                            molestiae veniam dolorem dignissimos, incidunt pariatur officiis
                            in quaerat enim!

                        </p>
                    </Col>
                    <Col></Col>
                </Row>

                <Blackcontent title="Projekt Entwicklung" text=" Lorem, ipsum dolor sit amet consectetur adipisicing elit.
              Voluptatem debitis cupiditate tempora quisquam magni asperiores
              veniam eos beatae odit soluta, molestias quod tenetur optio fuga
              voluptas repellendus adipisci ad. Vel? Lorem ipsum, dolor sit amet
              consectetur adipisicing elit. Laboriosam perferendis facere labore
              quidem aspernatur blanditiis est, aut sequi, voluptate autem
              molestiae veniam dolorem dignissimos, incidunt pariatur officiis
              in quaerat enim!" image={imgProjekt} />
                <Whitecontent title="Sanierung" text=" Lorem, ipsum dolor sit amet consectetur adipisicing elit.
              Voluptatem debitis cupiditate tempora quisquam magni asperiores
              veniam eos beatae odit soluta, molestias quod tenetur optio fuga
              voluptas repellendus adipisci ad. Vel? Lorem ipsum, dolor sit amet
              consectetur adipisicing elit. Laboriosam perferendis facere labore
              quidem aspernatur blanditiis est, aut sequi, voluptate autem
              molestiae veniam dolorem dignissimos, incidunt pariatur officiis
              in quaerat enim!" image={imgSanierung} />
                 <Blackcontent title="Architektur" text=" Lorem, ipsum dolor sit amet consectetur adipisicing elit.
              Voluptatem debitis cupiditate tempora quisquam magni asperiores
              veniam eos beatae odit soluta, molestias quod tenetur optio fuga
              voluptas repellendus adipisci ad. Vel? Lorem ipsum, dolor sit amet
              consectetur adipisicing elit. Laboriosam perferendis facere labore
              quidem aspernatur blanditiis est, aut sequi, voluptate autem
              molestiae veniam dolorem dignissimos, incidunt pariatur officiis
              in quaerat enim!" image={imgArchitektur} />


                <Row className="home-font mt-5 ">
                    <Col></Col>
                    <Col xs={10} md={5} className="text-justify">
                        <p>
                            Lorem, ipsum dolor sit amet consectetur adipisicing elit.
                            Voluptatem debitis cupiditate tempora quisquam magni asperiores
                            veniam eos beatae odit soluta, molestias quod tenetur optio fuga
                            voluptas repellendus adipisci ad. Vel? Lorem ipsum, dolor sit amet
                            consectetur adipisicing elit. Laboriosam perferendis facere labore
                            quidem aspernatur blanditiis est, aut sequi, voluptate autem
                            molestiae veniam dolorem dignissimos, incidunt pariatur officiis
                            in quaerat enim!
                        </p>
                    </Col>
                    <Col></Col>
                </Row>

                <Row className="mt-5">
                    <Footer />
                </Row>
            </Container>
        </>
    );
}
export default Home;
