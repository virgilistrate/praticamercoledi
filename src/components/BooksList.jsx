import tuttilibri from "../data/fantasy.json";
import { Component } from "react";
import { Card, Button, Container } from "react-bootstrap";

class BooksList extends Component {
  render() {
    return (
      <Container>
        {tuttilibri.map((libro) => {
          return (
            <Card style={{ width: "15rem" }}>
              <Card.Img variant="top" src={libro.img} />
              <Card.Body>
                <Card.Title>{libro.title}</Card.Title>
                <Card.Text>{libro.price}</Card.Text>
                <Button variant="primary">Go somewhere</Button>
              </Card.Body>
            </Card>
          );
        })}
      </Container>
    );
  }
}

export default BooksList;
