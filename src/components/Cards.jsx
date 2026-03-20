import { useEffect, useState } from "react";
import { Card, Button, Container, Row, Col } from "react-bootstrap";

function Cards() {
  const [productos, setProductos] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then(res => res.json())
      .then(data => setProductos(data));
  }, []);

  return (
    <Container className="mt-4">
      <Row>
        {productos.map(prod => (
          <Col md={4} key={prod.id} className="mb-4">
            <Card>
              <Card.Img variant="top" src={prod.image} />
              <Card.Body>
                <Card.Title>{prod.title}</Card.Title>
                <Card.Text>
                  {prod.description.substring(0, 80)}...
                </Card.Text>
                <Button variant="primary">Ver más</Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default Cards;