
import { Col, Container, Row, } from "react-bootstrap";
import "./Imageboard.css";
import { useState } from "react";

function Imagethumbnail(props: any) {
    const [isImageOpen, setImageOpen] = useState(false);
    const [imageUrl, setImageUrl] = useState('');

    //style="width: 300px; height: 337px; object-fit: cover;"
    const openImage = (url:any) => {
        setImageUrl(url);
        setImageOpen(true);
    };
    return (
        <>    {isImageOpen && (
            <div className="imagethumbnail-modal" onClick={() => setImageOpen(false)}>
                <img src={imageUrl} className="imagethumbnail-full-size" />
            </div>
        )}
            <Container className="saturation-hover imagethumbnail-bg mt-5 mb-3">
                <Row className="home-font pt-3">
                    <img
                        src={props.image}
                        className="imagethumbnail-thumbnail"
                        onClick={() => openImage(props.image)}
                    />
                
                </Row>
                <Row className="home-font">
                    <Col></Col>
                    <Col xs={10} md={10} className="text-justify text-center">
                        <h3>{props.title}</h3>
                        <p>
                            {props.text}
                        </p>
                    </Col>
                    <Col></Col>
                </Row>
            </Container>
            
        </>
    );
}
export default Imagethumbnail;
