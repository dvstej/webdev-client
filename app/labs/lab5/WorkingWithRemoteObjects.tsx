
"use client";

import { useState } from "react";

export default function WorkingWithRemoteObjects() {
  const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER || "http://localhost:4000";
  const ASSIGNMENT_API_URL = `${HTTP_SERVER}/lab5/assignment`;
  const MODULE_API_URL = `${HTTP_SERVER}/lab5/module`;

  const [assignment, setAssignment] = useState({
    id: 1,
    title: "NodeJS Assignment",
    description: "Create a NodeJS server with ExpressJS",
    due: "2021-10-10",
    completed: false,
    score: 0,
  });

  const [module, setModule] = useState({
    id: "M1",
    name: "Introduction to Node.js",
    description: "Learn Express HTTP routes",
    course: "CS5610",
  });

  const buttonStyle =
    "rounded bg-blue-600 px-3 py-1.5 text-sm text-white underline inline-block";

  const inputStyle = "border rounded p-2";

  return (
    <div id="wd-lab5-remote-objects" className="space-y-4">
      <h3>Working With Objects</h3>

      <div>
        <h4>Retrieving Objects</h4>
        <a
          id="wd-retrieve-assignments"
          className={buttonStyle}
          href={ASSIGNMENT_API_URL}
        >
          Get Assignment
        </a>
      </div>

      <div>
        <h4>Retrieving Properties</h4>
        <a
          id="wd-retrieve-assignment-title"
          className={buttonStyle}
          href={`${ASSIGNMENT_API_URL}/title`}
        >
          Get Title
        </a>
      </div>

      <div className="space-y-2">
        <h4>Modifying Properties</h4>

        <div className="flex items-center gap-2">
          <a
            id="wd-update-assignment-title"
            className={buttonStyle}
            href={`${ASSIGNMENT_API_URL}/title/${encodeURIComponent(assignment.title)}`}
          >
            Update Title
          </a>
          <input
            id="wd-assignment-title"
            className={inputStyle}
            value={assignment.title}
            onChange={(e) =>
              setAssignment({ ...assignment, title: e.target.value })
            }
          />
        </div>

        <div className="flex items-center gap-2">
          <a
            id="wd-update-assignment-score"
            className={buttonStyle}
            href={`${ASSIGNMENT_API_URL}/score/${assignment.score}`}
          >
            Update Score
          </a>
          <input
            id="wd-assignment-score"
            type="number"
            className={inputStyle}
            value={assignment.score}
            onChange={(e) =>
              setAssignment({
                ...assignment,
                score: Number(e.target.value),
              })
            }
          />
        </div>

        <div className="flex items-center gap-2">
          <a
            id="wd-update-assignment-completed"
            className={buttonStyle}
            href={`${ASSIGNMENT_API_URL}/completed/${assignment.completed}`}
          >
            Update Completed
          </a>
          <input
            id="wd-assignment-completed"
            type="checkbox"
            checked={assignment.completed}
            onChange={(e) =>
              setAssignment({
                ...assignment,
                completed: e.target.checked,
              })
            }
          />
        </div>
      </div>

      <div className="space-y-2">
        <h4>Module (On Your Own)</h4>

        <div className="flex flex-wrap gap-2">
          <a
            id="wd-retrieve-module"
            className={buttonStyle}
            href={MODULE_API_URL}
          >
            Get Module
          </a>

          <a
            id="wd-retrieve-module-name"
            className={buttonStyle}
            href={`${MODULE_API_URL}/name`}
          >
            Get Module Name
          </a>
        </div>

        <div className="flex items-center gap-2">
          <a
            id="wd-update-module-name"
            className={buttonStyle}
            href={`${MODULE_API_URL}/name/${encodeURIComponent(module.name)}`}
          >
            Update Module Name
          </a>
          <input
            id="wd-module-name"
            className={inputStyle}
            value={module.name}
            onChange={(e) =>
              setModule({ ...module, name: e.target.value })
            }
          />
        </div>

        <div className="flex items-center gap-2">
          <a
            id="wd-update-module-description"
            className={buttonStyle}
            href={`${MODULE_API_URL}/description/${encodeURIComponent(module.description)}`}
          >
            Update Module Description
          </a>
          <input
            id="wd-module-description"
            className={inputStyle}
            value={module.description}
            onChange={(e) =>
              setModule({ ...module, description: e.target.value })
            }
          />
        </div>
      </div>
    </div>
  );
}
