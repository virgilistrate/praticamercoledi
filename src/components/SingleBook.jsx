import { Component } from "react";
import { Card, Button, Container } from "react-bootstrap";

class SingleBook extends Component {
  render() {
    const libro = this.props.book;

    return (
      <Container>
        <Card style={{ width: "15rem" }}>
          <Card.Img variant="top" src={libro.img} />
          <Card.Body>
            <Card.Title>{libro.title}</Card.Title>
            <Card.Text>{libro.price}</Card.Text>
            <Button variant="primary">Go somewhere</Button>
          </Card.Body>
        </Card>
      </Container>
    );
  }
}

export default SingleBook;
