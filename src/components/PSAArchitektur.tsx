import React from 'react';
import "./PSAArchitektur.css";
import { Container, Row, Col } from 'react-bootstrap';

const PSAArchitecture = () => {
  return (
    <Container className="psa-architecture bordergr">
      <Row className="justify-content-center mb-3">
        <Col md={8} className="text-center grey pt-1">
          <h2><a href="/ueber-uns" className="alink">PSA Architektur</a></h2>
        </Col>
      </Row>
      <Row className="justify-content-center mb-2">
        <Col md={4} className="text-center pt-3 lightgrey">
          <div className="title-box">Dipl.-Ing. Holger Gurcke</div>
          <div className="subtitle-box">Geschäftsführung</div>
        </Col>
      </Row>
      <Row className="justify-content-center">
        <Col xs={6} md={3} className="section-box green"><a href="/plattformbauweise" className="alink"> Plattform Bauweise </a></Col>
        <Col xs={6} md={3} className="section-box green"><a href="/elementiertebauweise" className="alink">Elementiertes Bauen</a></Col>
        <Col xs={6} md={3} className="section-box green"><a href="/modularebauweise" className="alink">Modulare Bauweise</a></Col>
        <Col xs={6} md={3} className="section-box yellow"><a href="/sanierung" className="alink">Sanierung</a></Col>
        {/*]<Col xs={6} md={3} className="section-box blue">Partner</Col> */}
        
      </Row>
    </Container>
  );
};

export default PSAArchitecture;