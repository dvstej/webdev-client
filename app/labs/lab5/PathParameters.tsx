
"use client";

import { useState } from "react";

export default function PathParameters() {
  const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER || "http://localhost:4000";

  const [a, setA] = useState("34");
  const [b, setB] = useState("23");

  return (
    <div id="wd-lab5-path-parameters">
      <h3>Path Parameters</h3>

      <div className="flex gap-2 my-3" suppressHydrationWarning>
        <input
        suppressHydrationWarning
          type="number"
          value={a}
          onChange={(e) => setA(e.target.value)}
          className="border rounded p-2"
        />

        <input
        suppressHydrationWarning
          type="number"
          value={b}
          onChange={(e) => setB(e.target.value)}
          className="border rounded p-2"
        />
      </div>

      <div className="flex flex-wrap gap-2">
        <a
          id="wd-path-parameter-add"
          href={`${HTTP_SERVER}/lab5/add/${a}/${b}`}
          className="bg-blue-600 text-white px-3 py-2 rounded underline"
        >
          Add {a} + {b}
        </a>

        <a
          id="wd-path-parameter-subtract"
          href={`${HTTP_SERVER}/lab5/subtract/${a}/${b}`}
          className="bg-red-600 text-white px-3 py-2 rounded underline"
        >
          Subtract {a} - {b}
        </a>

        <a
          id="wd-path-parameter-multiply"
          href={`${HTTP_SERVER}/lab5/multiply/${a}/${b}`}
          className="bg-green-600 text-white px-3 py-2 rounded underline"
        >
          Multiply {a} × {b}
        </a>

        <a
          id="wd-path-parameter-divide"
          href={`${HTTP_SERVER}/lab5/divide/${a}/${b}`}
          className="bg-orange-600 text-white px-3 py-2 rounded underline"
        >
          Divide {a} ÷ {b}
        </a>
      </div>
    </div>
  );
}
