import { useState } from "react";
import { Card, ListGroup }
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
          <Card.Text className="text-justify">
            {props.cv1}
          </Card.Text>

        </Card.Body>
      </Card>
    </>
  );
}
export default Aboutcard;
