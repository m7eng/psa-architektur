import { Col, Row } from "react-bootstrap";
import "./Blackcontent.css";

function Blackcontent(props: any) {
    return (
        <Row style={{ maxWidth: "100%" }} className="center-content">
            <Row className="home-font blackcontent-background">
                <Col></Col>
                <Col xs={10} md={8} lg={6} xl={5} className="blackcontent-col">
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
                <Row className="blackcontent-background justify-content-center py-2">
                    <img src={props.image} className="text-center" style={{ maxWidth: "800px" }} />
                </Row>
            )}
        </Row>
    );
}
export default Blackcontent;
