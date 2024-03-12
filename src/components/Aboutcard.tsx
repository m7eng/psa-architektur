import { useState } from "react";
import {  Card,  ListGroup}
 from "react-bootstrap";
import "./Aboutcard.css";

function Aboutcard(props: any) {
  const [index, setIndex] = useState(0);

  const handleSelect = (selectedIndex: number) => {
    setIndex(selectedIndex);
  };
  return (
    <>
      <Card style={{ maxWidth: "20rem" }} className="">
        <Card.Img variant="top" src={props.avatar} />
        <Card.Body>
          <Card.Title className="my-font-one">{props.name}</Card.Title>
          <Card.Text>
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Modi blanditiis totam velit quae quia odit dolore debitis iusto. Veritatis tempore dolor magni. Eveniet maiores quod aliquam corrupti magni ratione praesentium!
          </Card.Text>
        </Card.Body>
        <ListGroup className="list-group-flush">
          <ListGroup.Item>Cras justo odio</ListGroup.Item>
          <ListGroup.Item>Dapibus ac facilisis in</ListGroup.Item>
          <ListGroup.Item>Vestibulum at eros</ListGroup.Item>
        </ListGroup>
      </Card>
    </>
  );
}
export default Aboutcard;
