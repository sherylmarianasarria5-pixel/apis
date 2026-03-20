import { useEffect, useState } from "react";
import { Table, Container } from "react-bootstrap";

function Tabla() {
  const [paises, setPaises] = useState([]);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch("https://restcountries.com/v3.1/region/america")
      .then(res => {
        if (!res.ok) {
          throw new Error("Error en API");
        }
        return res.json();
      })
      .then(data => {
        if (Array.isArray(data)) {
          setPaises(data);
        } else {
          setError(true);
        }
      })
      .catch(() => setError(true));
  }, []);

  if (error) return <h2>Error cargando datos </h2>;
  if (paises.length === 0) return <h2>Cargando...</h2>;

  return (
    <Container className="mt-4">
      <h2>Tabla de Países</h2>

      <Table striped bordered hover>
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Capital</th>
            <th>Región</th>
            <th>Subregión</th>
            <th>Población</th>
            <th>Área</th>
            <th>Continente</th>
            <th>Idioma</th>
            <th>Moneda</th>
            <th>Código</th>
            <th>Bandera</th>
          </tr>
        </thead>

        <tbody>
          {paises.map((pais, index) => (
            <tr key={index}>
              <td>{pais.name?.common}</td>
              <td>{pais.capital?.[0]}</td>
              <td>{pais.region}</td>
              <td>{pais.subregion}</td>
              <td>{pais.population}</td>
              <td>{pais.area}</td>
              <td>{pais.continents?.[0]}</td>
              <td>{pais.languages ? Object.values(pais.languages)[0] : "N/A"}</td>
              <td>{pais.currencies ? Object.values(pais.currencies)[0].name : "N/A"}</td>
              <td>{pais.cca2}</td>
              <td>
                <img src={pais.flags?.png} width="40" />
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </Container>
  );
}

export default Tabla;