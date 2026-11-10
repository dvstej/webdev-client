
"use client";

import { useState } from "react";

export default function StringStateVariables() {
  const [firstName, setFirstName] = useState("John");

  // On Your Own
  const [lastName, setLastName] = useState("Doe");

  // With AI
  const [nickName, setNickName] = useState("JD");

  return (
    <div id="wd-string-state-variables">
      <h2>String State Variables</h2>

      {/* Textbook Example */}
      <p>{firstName}</p>

      <input
        className="w-full max-w-sm rounded border border-neutral-300 px-3 py-1.5"
        value={firstName}
        onChange={(e) => setFirstName(e.target.value)}
        id="wd-first-name"
      />

      <hr />

      {/* On Your Own */}
      <h3>On Your Own</h3>
      <p>
        Full Name: {firstName} {lastName}
      </p>

      <input
        className="w-full max-w-sm rounded border border-neutral-300 px-3 py-1.5"
        value={lastName}
        onChange={(e) => setLastName(e.target.value)}
        id="wd-last-name"
        placeholder="Last Name"
      />

      <hr />

      {/* With AI */}
      <h3>With AI</h3>
      <p>Nickname: {nickName}</p>

      <input
        className="w-full max-w-sm rounded border border-neutral-300 px-3 py-1.5"
        value={nickName}
        onChange={(e) => setNickName(e.target.value)}
        id="wd-nick-name"
        placeholder="Nickname"
      />

      <hr />
    </div>
  );
}
