export default function IfElse() {
  let true1 = true,
    false1 = false;

  return (
    <div id="wd-if-else">
      <h4>If Else</h4>

      {/* Main Exercise */}
      {true1 && <p>true1</p>}
      {!false1 ? <p>!false1</p> : <p>false1</p>}

      {/* On Your Own */}
      {!false1 && <p>not false1</p>}

      {/* With AI - Hidden because false1 is false */}
      {false1 && <p>false1</p>}

      <hr />
    </div>
  );
}