
"use client";

import { useState } from "react";

function dateObjectToHtmlDateString(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function htmlDateStringToDate(dateString: string) {
  const [year, month, day] = dateString.split("-").map(Number);
  return new Date(year, month - 1, day, 0, 0);
}

export default function DateStateVariable() {
  const [startDate, setStartDate] = useState(
    new Date(2026, 0, 15, 10, 30)
  );

  // On Your Own
  const [endDate, setEndDate] = useState(
    new Date(2026, 0, 30, 10, 30)
  );

  // With AI
  const [dueDate, setDueDate] = useState(
    new Date(2026, 0, 22, 10, 30)
  );

  return (
    <div id="wd-date-state-variables">
      <h2>Date State Variables</h2>

      {/* Textbook Example */}
      <h3>{startDate.toDateString()}</h3>
      <h3>{dateObjectToHtmlDateString(startDate)}</h3>

      <input
        type="date"
        className="rounded border border-neutral-300 px-3 py-1.5"
        value={dateObjectToHtmlDateString(startDate)}
        onChange={(e) =>
          setStartDate(htmlDateStringToDate(e.target.value))
        }
        id="wd-start-date"
      />

      <hr />

      {/* On Your Own */}
      <h3>On Your Own</h3>
      <p>End Date: {endDate.toDateString()}</p>
      <p>{dateObjectToHtmlDateString(endDate)}</p>

      <input
        type="date"
        className="rounded border border-neutral-300 px-3 py-1.5"
        value={dateObjectToHtmlDateString(endDate)}
        onChange={(e) =>
          setEndDate(htmlDateStringToDate(e.target.value))
        }
        id="wd-end-date"
      />

      <hr />

      {/* With AI */}
      <h3>With AI</h3>
      <p>Due Date: {dueDate.toDateString()}</p>
      <p>{dateObjectToHtmlDateString(dueDate)}</p>

      <input
        type="date"
        className="rounded border border-neutral-300 px-3 py-1.5"
        value={dateObjectToHtmlDateString(dueDate)}
        onChange={(e) =>
          setDueDate(htmlDateStringToDate(e.target.value))
        }
        id="wd-due-date"
      />

      <hr />
    </div>
  );
}
