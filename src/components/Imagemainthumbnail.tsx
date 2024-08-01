
import { Col, Container, Row, } from "react-bootstrap";
import "./Imagemainthumbnail.css";
import { useState } from "react";

function Imagemainthumbnail(props: any) {
    const [isImageOpen, setImageOpen] = useState(false);
    const [imageUrl, setImageUrl] = useState('');

    //style="width: 300px; height: 337px; object-fit: cover;"
    const openImage = (url: any) => {
        setImageUrl(url);
        setImageOpen(true);
    };
    return (
        <>    {isImageOpen && (
            <div className="imagethumbnail-modal" onClick={() => setImageOpen(false)}>
                <img src={imageUrl} className="imagethumbnail-full-size" />
            </div>
        )}
            <div className="saturation-hover imagethumbnail-bg-main mt-5 mb-3 home-font div-content mx-auto">
                <div className="center-content">
                    <img
                        src={props.image}
                        className="imagethumbnail-thumbnail-main"
                        onClick={() => openImage(props.image)}
                    />
                </div>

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
            </div>

        </>
    );
}
export default Imagemainthumbnail;
