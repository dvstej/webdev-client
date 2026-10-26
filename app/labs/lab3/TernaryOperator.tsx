export default function TernaryOperator() {
  let loggedIn = true;

  // On Your Own
  const hour = 9;

  // With AI
  const premium = false;

  return (
    <div id="wd-ternary-operator">
      <h4>Logged In</h4>

      {/* Main Exercise */}
      {loggedIn ? <p>Welcome</p> : <p>Please login</p>}

      {/* On Your Own */}
      {hour < 12 ? <p>Good morning</p> : <p>Good afternoon</p>}

      {/* With AI */}
      {premium ? <p>Premium</p> : <p>Free</p>}

      <hr />
    </div>
  );
}