// Main Exercise
const subtract = (a: number, b: number) => {
  return a - b;
};

// On Your Own
const add = (a: number, b: number) => {
  return a + b;
};

// With AI
const multiply = (a: number, b: number) => {
  return a * b;
};

export default function ArrowFunctions() {
  const threeMinusOne = subtract(3, 1);
  console.log(threeMinusOne);

  return (
    <div id="wd-arrow-functions">
      <h4>New ES6 arrow functions</h4>

      {/* Main Exercise */}
      threeMinusOne = {threeMinusOne} <br />
      subtract(3, 1) = {subtract(3, 1)} <br />

      {/* On Your Own */}
      add(2, 4) = {add(2, 4)} <br />

      {/* With AI */}
      multiply(3, 4) = {multiply(3, 4)}

      <hr />
    </div>
  );
}