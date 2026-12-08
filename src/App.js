import React, { useState } from "react";
import axios from "axios";
import {
  Container,
  Form,
  FormControl,
  Col,
  Row,
  Card,
  Button,
  Modal,
} from "react-bootstrap";

function App() {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [error, setError] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const apikey = "ea38c7cc";

  const searchMovies = async (e) => {
    e.preventDefault();

    if (query.trim() === "") {
      setError("Please enter a movie name");
      setShowModal(true);
      return;
    }

    try {
      const response = await axios.get(
        `https://www.omdbapi.com/?s=${encodeURIComponent(query)}&apikey=${apikey}`
      );

      if (response.data.Response === "False") {
        setError(response.data.Error);
        setShowModal(true);
        setMovies([]);
        setSelectedMovie(null);
      } else {
        setMovies(response.data.Search || []);
        setSelectedMovie(null);
      }
    } catch (error) {
      setError(error.message);
      setShowModal(true);
    }
  };

  const getMovieDetails = async (id) => {
    try {
      const response = await axios.get(
        `https://www.omdbapi.com/?i=${id}&apikey=${apikey}`
      );

      if (response.data.Response === "False") {
        setError(response.data.Error);
        setShowModal(true);
      } else {
        setSelectedMovie(response.data);
      }
    } catch (error) {
      setError(error.message);
      setShowModal(true);
    }
  };

  const handleClose = () => {
    setShowModal(false);
    setError(null);
  };

  return (
    <>
      {apikey === "" && (
        <h1>
          Please visit this website and create your API key and paste it
          in the App.js file.{" "}
          <a
            href="https://www.omdbapi.com/apikey.aspx"
            target="_blank"
            rel="noopener noreferrer"
          >
            Click
          </a>
        </h1>
      )}

      {apikey !== "" && (
        <Container>
          <h1 className="my-4">Movie Search App by Guvi</h1>

          <Form onSubmit={searchMovies} className="mb-4">
            <FormControl
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search for movies"
              className="mr-sm-2"
            />

            <Button
              variant="primary"
              className="mt-3"
              type="submit"
            >
              Search
            </Button>
          </Form>

          {selectedMovie && (
            <Row>
              <Col>
                <Card className="mt-4">
                  <Card.Img
                    variant="top"
                    style={{width:"300px", height:"300px"}}
                    src={selectedMovie.Poster}
                    alt={selectedMovie.Title}
                  />

                  <Card.Body>
                    <Card.Title>
                      {selectedMovie.Title}
                    </Card.Title>

                    <Card.Text>
                      <strong>Year:</strong> {selectedMovie.Year}
                    </Card.Text>

                    <Card.Text>
                      <strong>Plot:</strong> {selectedMovie.Plot}
                    </Card.Text>

                    <Card.Text>
                      <strong>Director:</strong> {selectedMovie.Director}
                    </Card.Text>

                    <Card.Text>
                      <strong>Cast:</strong> {selectedMovie.Actors}
                    </Card.Text>
                  </Card.Body>
                </Card>
              </Col>
            </Row>
          )}

          <Row>
            {movies.map((movie) => (
              <Col
                key={movie.imdbID}
                sm={12}
                md={6}
                lg={4}
                className="mb-4"
              >
                <Card
                  onClick={() => getMovieDetails(movie.imdbID)}
                  style={{ cursor: "pointer" }}
                >
                  <Card.Img
                    variant="top"
                    style={{ width: "250px", height: "150px" }}
                    src={movie.Poster}
                    alt={movie.Title}
                  />

                  <Card.Body>
                    <Card.Title>{movie.Title}</Card.Title>
                    <Card.Text>{movie.Year}</Card.Text>
                    <Card.Text>{movie.imdbID}</Card.Text>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>

          

          <Modal show={showModal} onHide={handleClose}>
            <Modal.Header closeButton>
              <Modal.Title>Error</Modal.Title>
            </Modal.Header>

            <Modal.Body>{error}</Modal.Body>

            <Modal.Footer>
              <Button variant="secondary" onClick={handleClose}>
                Close
              </Button>
            </Modal.Footer>
          </Modal>
        </Container>
      )}
    </>
  );
}

export default App;