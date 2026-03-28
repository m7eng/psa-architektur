import { Col, Row } from "react-bootstrap";
import "./Whitecontent.css";

function Whitecontent(props: any) {
    return (
        <Row className="mt-0 center-content whitecontent-bg content-width">
            <Row className="home-font">
                <Col></Col>
                <Col xs={10} md={8} className="text-justify">
                    <h3>{props.title}</h3>
                    {props.text1 && <p>{props.text1}</p>}
                    {props.text2 && <p>{props.text2}</p>}
                    {props.text3 && <p>{props.text3}</p>}
                    {props.text4 && <p>{props.text4}</p>}
                    {props.text5 && <p>{props.text5}</p>}
                    {props.text6 && <p>{props.text6}</p>}
                    {props.text7 && <p>{props.text7}</p>}
                    {props.text8 && <p>{props.text8}</p>}
                    {props.text9 && <p>{props.text9}</p>}
                    {props.text10 && <p>{props.text10}</p>}
                </Col>
                <Col></Col>
            </Row>
            {props.image && (
                <Row className="justify-content-center">
                    <img src={props.image} className="text-center" style={{ maxWidth: "800px" }} />
                </Row>
            )}
        </Row>
    );
}
export default Whitecontent;
