export default function FilterFunction() {
  let numberArray1 = [1, 2, 4, 5, 6];

  // Main Exercise
  const numbersGreaterThan2 = numberArray1.filter((a) => a > 2);
  const evenNumbers = numberArray1.filter((a) => a % 2 === 0);
  const oddNumbers = numberArray1.filter((a) => a % 2 !== 0);

  // On Your Own
  const numbersGreaterThanOrEqualTo5 = numberArray1.filter(
    (a) => a >= 5
  );

  // With AI
  const numbersLessThan2 = numberArray1.filter((a) => a < 2);

  return (
    <div id="wd-filter-function">
      <h4>Filter Function</h4>

      {/* Main Exercise */}
      numbersGreaterThan2 = {numbersGreaterThan2} <br />
      evenNumbers = {evenNumbers} <br />
      oddNumbers = {oddNumbers} <br />

      {/* On Your Own */}
      numbersGreaterThanOrEqualTo5 = {numbersGreaterThanOrEqualTo5} <br />

      {/* With AI */}
      numbersLessThan2 = {numbersLessThan2}

      <hr />
    </div>
  );
}
