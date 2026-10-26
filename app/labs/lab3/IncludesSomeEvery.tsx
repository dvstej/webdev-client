export default function IncludesSomeEvery() {
  const numbers = [1, 2, 3, 4, 5];

  // Main Exercise
  const includes3 = numbers.includes(3);
  const includes8 = numbers.includes(8);
  const someGreaterThan4 = numbers.some((n) => n > 4);
  const everyGreaterThan0 = numbers.every((n) => n > 0);

  // On Your Own
  const everyGreaterThan4 = numbers.every((n) => n > 4);
  const someEqualTo1 = numbers.some((n) => n === 1);

  // With AI
  const includes5 = numbers.includes(5);

  return (
    <div id="wd-includes-some-every">
      <h4>Includes, Some, Every</h4>

      {/* Main Exercise */}
      includes(3) = {includes3 + ""} <br />
      includes(8) = {includes8 + ""} <br />
      some(n &gt; 4) = {someGreaterThan4 + ""} <br />
      every(n &gt; 0) = {everyGreaterThan0 + ""} <br />

      {/* On Your Own */}
      every(n &gt; 4) = {everyGreaterThan4 + ""} <br />
      some(n === 1) = {someEqualTo1 + ""} <br />

      {/* With AI */}
      includes(5) = {includes5 + ""}

      <hr />
    </div>
  );
}