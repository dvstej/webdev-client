export default function Spreading() {
  // Main Exercise - Array Spread
  const arr1 = [1, 2, 3];
  const arr2 = [...arr1, 4, 5, 6];

  // With AI - Additional Array Spread
  const arr3 = [...arr2, 7];

  // Main Exercise - Object Spread
  const obj1 = { a: 1, b: 2, c: 3 };

  const obj2 = { ...obj1, d: 4, e: 5, f: 6 };

  const obj3 = { ...obj1, b: 4 };

  // On Your Own - Override property a
  const obj4 = { ...obj2, a: 10 };

  return (
    <div id="wd-spreading">
      <h2>Spread Operator</h2>

      <h3>Array Spread</h3>

      arr1 = {JSON.stringify(arr1)} <br />
      arr2 = {JSON.stringify(arr2)} <br />

      {/* With AI */}
      arr3 = {JSON.stringify(arr3)} <br />

      <h3>Object Spread</h3>

      obj1 = {JSON.stringify(obj1)} <br />
      obj2 = {JSON.stringify(obj2)} <br />
      obj3 = {JSON.stringify(obj3)} <br />

      {/* On Your Own */}
      obj4 = {JSON.stringify(obj4)} <br />

      <hr />
    </div>
  );
}