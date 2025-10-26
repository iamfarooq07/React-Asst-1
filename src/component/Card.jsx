import React from "react";

function Card(props) {
  console.log(props);
  return (
    <div>
      <h1>{props.name}</h1>
      <h2>{props.price}</h2>
      <h3>{props.status}</h3>
    </div>
  );
}

export default Card;
