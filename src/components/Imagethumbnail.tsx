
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
            <div className="saturation-hover imagethumbnail-bg mt-5 mb-3">
                <Row className="home-font ">
                    <img
                        src={props.image}
                        className="imagethumbnail-thumbnail"
                        onClick={() => openImage(props.image)}
                    />
                
                </Row>
               
            </div>
            
        </>
    );
}
export default Imagethumbnail;
