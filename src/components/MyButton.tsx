
import { Col, Container, Row, } from "react-bootstrap";
import "./MyButton.css";
import { useState } from "react";

function MyButton(props: any) {


    return (
        <>

            <a href={props.link} className="myButton">{props.caption}</a>
        </>
    );
}
export default MyButton;
