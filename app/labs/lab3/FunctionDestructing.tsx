export default function FunctionDestructing() {
  // Main Exercise
  const add = (a: number, b: number) => a + b;
  const sum = add(1, 2);

  const subtract = ({ a, b }: { a: number; b: number }) => a - b;
  const difference = subtract({ a: 4, b: 2 });

  // On Your Own - Multiply using destructuring
  const multiply = ({ a, b }: { a: number; b: number }) => a * b;
  const product = multiply({ a: 5, b: 3 });

  // On Your Own - Default parameter
  const greet = (name: string = "Ada") => `Hello, ${name}!`;
  const greeting = greet();

  // With AI - Divide using destructuring
  const divide = ({ a, b }: { a: number; b: number }) => a / b;
  const quotient = divide({ a: 10, b: 2 });

  return (
    <div id="wd-function-destructing">
      <h2>Function Destructing</h2>

      {/* Main Exercise */}
      const add = (a, b) =&gt; a + b; <br />
      const sum = add(1, 2); <br />
      const subtract = (&#123; a, b &#125;) =&gt; a - b; <br />
      const difference = subtract(&#123; a: 4, b: 2 &#125;); <br />

      sum = {sum} <br />
      difference = {difference} <br />

      {/* On Your Own */}
      <h3>Multiply Function</h3>
      product = {product} <br />

      <h3>Default Parameter</h3>
      greeting = {greeting} <br />

      {/* With AI */}
      <h3>Divide Function</h3>
      quotient = {quotient}

      <hr />
    </div>
  );
}