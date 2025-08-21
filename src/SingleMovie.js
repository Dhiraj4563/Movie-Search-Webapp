import React from 'react';
import {useParams} from"react-router-dom";

const SingleMovie = () => {
    const {id}=useParams();
  return (
    <div>
     <div>Our single movie {id}</div>
    </div>
  );
}

export default SingleMovie;
