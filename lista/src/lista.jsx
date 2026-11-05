import { useState } from "react";

const numbers = [1, 2, 3, 4, 5];
const listItems = numbers.map((number) => 
  <li key={number.toString()}>
    {number}
  </li>
);

function NumberList() {
    return (
        <div>
            <h1>Lista liczb</h1>
            <ul>{listItems}</ul>
        </div>
    );
}
export default NumberList;