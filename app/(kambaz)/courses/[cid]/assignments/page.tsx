
"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { FaPlus, FaSearch } from "react-icons/fa";

import AssignmentItem from "./AssignmentItem";
import { useAssignmentsStore } from "../../../store/assignmentsStore";
import { useAccountContext } from "../../../account/AccountContext";

export default function Assignments() {
  const { cid } = useParams();
  const router = useRouter();

  const courseId = typeof cid === "string" ? cid : "";

  const [search, setSearch] = useState("");

  const assignments = useAssignmentsStore(
    (state) => state.assignments
  );

  const { currentUser } = useAccountContext();

  const canManage =
    currentUser?.role === "FACULTY" ||
    currentUser?.role === "ADMIN";

  const courseAssignments = assignments.filter(
    (assignment) =>
      assignment.course === courseId &&
      assignment.title
        .toLowerCase()
        .includes(search.toLowerCase())
  );

  const createAssignment = () => {
    router.push(
      `/courses/${courseId}/assignments/new`
    );
  };

  return (
    <div id="wd-assignments">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="relative">
          <FaSearch className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500" />

          <input
            placeholder="Search for Assignments"
            id="wd-search-assignment"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="rounded border border-neutral-300 py-1.5 pl-9 pr-3 text-sm"
          />
        </div>

        {canManage && (
          <div className="flex gap-2">
            <button
              id="wd-add-assignment-group"
              type="button"
              className="inline-flex items-center gap-1 rounded border border-neutral-300 bg-white px-3 py-1.5 text-sm"
            >
              <FaPlus /> Group
            </button>

            <button
              id="wd-add-assignment"
              type="button"
              onClick={createAssignment}
              className="inline-flex items-center gap-1 rounded bg-red-600 px-3 py-1.5 text-sm font-medium text-white"
            >
              <FaPlus /> Assignment
            </button>
          </div>
        )}
      </div>

      <h3
        id="wd-assignments-title"
        className="mb-3 flex items-center justify-between rounded bg-neutral-200 p-3 text-lg"
      >
        <span>ASSIGNMENTS 40% of Total</span>

        {canManage && (
          <button
            type="button"
            onClick={createAssignment}
            aria-label="Add assignment"
            className="rounded border border-neutral-300 bg-white px-2 py-0.5 text-sm"
          >
            <FaPlus />
          </button>
        )}
      </h3>

      <ul
        id="wd-assignment-list"
        className="m-0 list-none p-0"
      >
        {courseAssignments.map((assignment) => (
          <AssignmentItem
            key={assignment._id}
            cid={courseId}
            aid={assignment._id}
            title={assignment.title}
            details={`Multiple Modules | Not available until ${
              assignment.available || "Not set"
            } | Due ${
              assignment.due || "Not set"
            } | ${assignment.points} pts`}
            canManage={canManage}
          />
        ))}
      </ul>
    </div>
  );
}
