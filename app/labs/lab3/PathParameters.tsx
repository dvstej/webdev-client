import Link from "next/link";

export default function PathParameters() {
  return (
    <div id="wd-path-parameters">
      <h2>Path Parameters</h2>

      {/* Main Examples */}
      <Link href="/labs/lab3/add/1/2">1 + 2</Link>
      <br />

      <Link href="/labs/lab3/add/3/4">3 + 4</Link>
      <br />

      {/* On Your Own */}
      <Link href="/labs/lab3/add/10/15">10 + 15</Link>
      <br />

      {/* With AI */}
      <Link href="/labs/lab3/add/5/6">5 + 6</Link>
    </div>
  );
}