export default function Destructing() {
  // Main Exercise + With AI
  const person = {
    name: "John",
    age: 25,
    city: "Boston",
  };

  const { name, age, city } = person;

  // Main Exercise + On Your Own
  const numbers = ["one", "two", "three", "four"];

  const [first, second, third, fourth] = numbers;

  return (
    <div id="wd-destructing">
      <h2>Destructing</h2>

      <h3>Object Destructing</h3>

      const &#123; name, age &#125; = &#123; name: "John", age: 25 &#125;
      <br />
      <br />

      name = {name} <br />
      age = {age} <br />

      {/* With AI */}
      city = {city}

      <h3>Array Destructing</h3>

      const [first, second, third] = ["one","two","three"]
      <br />
      <br />

      first = {first} <br />
      second = {second} <br />
      third = {third} <br />

      {/* On Your Own */}
      fourth = {fourth}

      <hr />
    </div>
  );
}