export default function FindFunction() {
  let numberArray1 = [1, 2, 3, 4, 5];
  let stringArray1 = ["string1", "string2", "string3"];

  // Main Exercise
  const four = numberArray1.find((a) => a === 4);
  const string3 = stringArray1.find((a) => a === "string3");

  // On Your Own
  const missingValue = numberArray1.find((a) => a === 10);

  // With AI
  const two = numberArray1.find((a) => a === 2);

  return (
    <div id="wd-find-function">
      <h4>Find Function</h4>

      {/* Main Exercise */}
      four = {four} <br />
      string3 = {string3} <br />

      {/* On Your Own */}
      missingValue = {String(missingValue)} <br />

      {/* With AI */}
      two = {two}

      <hr />
    </div>
  );
}