
"use client";

import { useSearchParams } from "next/navigation";

export default function QueryCalculator() {
  const searchParams = useSearchParams();

  const aRaw = searchParams.get("a") || "0";
  const bRaw = searchParams.get("b") || "0";
  const cRaw = searchParams.get("c") || "0";
  const sampleCRaw = searchParams.get("sampleC");

  const a = parseFloat(aRaw);
  const b = parseFloat(bRaw);
  const c = parseFloat(cRaw);

  return (
    <div id="wd-query-calculator">
      <h1>Calculator – Query Parameters</h1>

      <p>Raw query values (already decoded by Next.js):</p>
      <p>a = <code>{aRaw}</code></p>
      <p>b = <code>{bRaw}</code></p>

      {/* On Your Own */}
      <h2>On Your Own</h2>
      <p>c = <code>{cRaw}</code></p>

      {/* With AI */}
      <h2>With AI</h2>
      <p>Sample value = <code>{sampleCRaw ?? "Not provided"}</code></p>

      <h2 className="text-green-700">
        Sum = {a + b + c}
      </h2>
    </div>
  );
}
