
"use client";

import { useParams } from "next/navigation";

export default function PathCalculatorThree() {
  const params = useParams();

  const aRaw = params.a as string;
  const bRaw = params.b as string;
  const cRaw = params.c as string;

  const a = parseFloat(aRaw);
  const b = parseFloat(bRaw);
  const c = parseFloat(cRaw);

  return (
    <div id="wd-path-calculator">
      <h1>Calculator – Path Parameters</h1>

      <h2>On Your Own</h2>

      <p>a = <code>{aRaw}</code></p>
      <p>b = <code>{bRaw}</code></p>
      <p>c = <code>{cRaw}</code></p>

      <h2 className="text-green-700">
        Sum = {a + b + c}
      </h2>
    </div>
  );
}
