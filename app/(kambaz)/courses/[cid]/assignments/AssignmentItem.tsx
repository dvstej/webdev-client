
"use client";

import Link from "next/link";
import { FaFileAlt, FaTrash } from "react-icons/fa";

import { useAssignmentsStore } from "../../../store/assignmentsStore";

export default function AssignmentItem({
  cid,
  aid,
  title,
  details,
  canManage,
}: {
  cid: string;
  aid: string;
  title: string;
  details: string;
  canManage: boolean;
}) {
  const deleteAssignment = useAssignmentsStore(
    (state) => state.deleteAssignment
  );

  const assignments = useAssignmentsStore(
    (state) => state.assignments
  );

  const handleDelete = () => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${title}"?`
    );

    if (!confirmed) return;

    // Verify the assignment belongs to this course
    const belongsToCourse = assignments.some(
      (assignment) =>
        assignment._id === aid &&
        assignment.course === cid
    );

    if (!belongsToCourse) return;

    deleteAssignment(aid);
  };

  return (
    <li className="wd-assignment-list-item mb-3 flex items-start gap-3 border border-neutral-300 border-l-[3px] border-l-green-600 bg-white p-3">
      <FaFileAlt className="mt-1 shrink-0 text-xl text-green-700" />

      <div className="min-w-0 flex-1">
        <Link
          href={`/courses/${cid}/assignments/${aid}`}
          className="wd-assignment-link font-semibold text-neutral-900 no-underline"
        >
          {title}
        </Link>

        <div className="mt-1 text-sm text-neutral-600">
          {details}
        </div>
      </div>

      {canManage && (
        <button
          type="button"
          title={`Delete ${title}`}
          aria-label={`Delete ${title}`}
          onClick={handleDelete}
          className="rounded p-2 text-red-600 hover:bg-red-50"
        >
          <FaTrash />
        </button>
      )}
    </li>
  );
}
