import React from "react";
import MovieCard from "./MovieCard";
import { Row, Col } from "react-bootstrap";

const MovieList = ({ movies }) => {
  return (
    <Row>
      {movies.map((movie, index) => (
        <Col key={index} md={4}>
          <MovieCard {...movie} />
        </Col>
      ))}
    </Row>
  );
};

export default MovieList;
