
"use client";

import { useState } from "react";

export default function ObjectStateVariable() {
  const [person, setPerson] = useState({
    name: "Peter",
    age: 24,
    city: "New York", // On Your Own
    sampleCity: "Boston", // With AI
  });

  return (
    <div id="wd-object-state-variables">
      <h2>Object State Variables</h2>

      <pre>{JSON.stringify(person, null, 2)}</pre>

      {/* Textbook Example */}
      <input
        className="mb-2 block w-full max-w-sm rounded border border-neutral-300 px-3 py-1.5"
        value={person.name}
        onChange={(e) =>
          setPerson({ ...person, name: e.target.value })
        }
        id="wd-person-name"
      />

      <input
        type="number"
        className="block w-full max-w-sm rounded border border-neutral-300 px-3 py-1.5"
        value={person.age}
        onChange={(e) =>
          setPerson({
            ...person,
            age: parseInt(e.target.value) || 0,
          })
        }
        id="wd-person-age"
      />

      <hr />

      {/* On Your Own */}
      <h3>On Your Own</h3>

      <input
        className="mb-2 block w-full max-w-sm rounded border border-neutral-300 px-3 py-1.5"
        value={person.city}
        onChange={(e) =>
          setPerson({ ...person, city: e.target.value })
        }
        id="wd-person-own-city"
        placeholder="Enter your city"
      />

      <hr />

      {/* With AI */}
      <h3>With AI</h3>

      <input
        className="mb-2 block w-full max-w-sm rounded border border-neutral-300 px-3 py-1.5"
        value={person.sampleCity}
        onChange={(e) =>
          setPerson({ ...person, sampleCity: e.target.value })
        }
        id="wd-person-city"
        placeholder="Sample city"
      />

      <hr />
    </div>
  );
}
