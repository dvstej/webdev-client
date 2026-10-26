export default function ConditionalOutputInline() {
  const loggedIn = false;

  // On Your Own
  const guest = true;

  // With AI
  const admin = true;

  return (
    <div id="wd-conditional-output-inline">

      {/* Main Exercise */}
      {loggedIn && <h2>Welcome Inline</h2>}
      {!loggedIn && <h2>Please login Inline</h2>}

      {/* On Your Own */}
      {guest && <h2>Guest Inline</h2>}

      {/* With AI */}
      {admin && <h2>Admin Inline</h2>}

    </div>
  );
}