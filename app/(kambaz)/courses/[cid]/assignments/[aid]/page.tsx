
"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";

import {
  useAssignmentsStore,
  type Assignment,
} from "../../../../store/assignmentsStore";

import { useAccountContext } from "../../../../account/AccountContext";

// HTML date inputs expect YYYY-MM-DD.
function dateValue(value: string) {
  return /^\d{4}-\d{2}-\d{2}$/.test(value)
    ? value
    : "";
}

export default function AssignmentEditor() {
  const params = useParams();
  const router = useRouter();

  const cid = typeof params.cid === "string"
    ? params.cid
    : "";

  const aid = typeof params.aid === "string"
    ? params.aid
    : "";

  const isNew = aid === "new";

  const assignments = useAssignmentsStore(
    (state) => state.assignments
  );

  const addAssignment = useAssignmentsStore(
    (state) => state.addAssignment
  );

  const updateAssignment = useAssignmentsStore(
    (state) => state.updateAssignment
  );

  const { currentUser } = useAccountContext();

  const canManage =
    currentUser?.role === "FACULTY" ||
    currentUser?.role === "ADMIN";

  const existingAssignment = assignments.find(
    (a) => a._id === aid && a.course === cid
  );

  const [draft, setDraft] = useState<Assignment>(
    () =>
      existingAssignment
        ? { ...existingAssignment }
        : {
            _id: "",
            title: "",
            description: "",
            points: 100,
            course: cid,
            due: "",
            available: "",
            until: "",
            group: "ASSIGNMENTS",
            displayGradeAs: "Percentage",
            submissionType: "Online",
          }
  );

  const [error, setError] = useState("");

  const updateField = (
    changes: Partial<Assignment>
  ) => {
    setDraft((current) => ({
      ...current,
      ...changes,
    }));
  };

  
const saveAssignment = async () => {
  if (!canManage || !cid) return;

  if (!draft.title.trim()) {
    setError("Please enter an assignment name.");
    return;
  }

  const data = {
    ...draft,
    title: draft.title.trim(),
    course: cid,
  };

  if (isNew) {
    const { _id, ...newAssignment } = data;

    await addAssignment(newAssignment);
  } else {
    // Only update the assignment in this course
    if (
      !existingAssignment ||
      existingAssignment.course !== cid
    ) {
      return;
    }

    await updateAssignment({
      ...data,
      _id: existingAssignment._id,
    });
  }

  router.push(`/courses/${cid}/assignments`);
};


  if (!isNew && !existingAssignment) {
    return (
      <div className="p-4">
        <p>Assignment not found.</p>
        <Link href={`/courses/${cid}/assignments`}>
          Back to Assignments
        </Link>
      </div>
    );
  }

  if (isNew && !canManage) {
    return (
      <p className="p-4">
        Only faculty can create assignments.
      </p>
    );
  }

  return (
    <div
      id="wd-assignments-editor"
      className="max-w-3xl p-4"
    >
      <h2 className="mb-4 text-xl font-semibold">
        {isNew ? "New Assignment" : "Edit Assignment"}
      </h2>

      <label
        htmlFor="wd-name"
        className="mb-1 block font-medium"
      >
        Assignment Name
      </label>

      <input
        id="wd-name"
        value={draft.title}
        disabled={!canManage}
        onChange={(e) =>
          updateField({ title: e.target.value })
        }
        className="mb-3 w-full rounded border border-neutral-300 p-2"
      />

      {/* Preserve the original With AI ID field */}
      <p
        id="wd-assignment-id"
        className="mb-3 text-sm text-gray-600"
      >
        Assignment id: {isNew ? "New assignment" : aid}
      </p>

      <label
        htmlFor="wd-description"
        className="mb-1 block font-medium"
      >
        Description
      </label>

      <textarea
        id="wd-description"
        value={draft.description}
        disabled={!canManage}
        onChange={(e) =>
          updateField({ description: e.target.value })
        }
        rows={8}
        className="mb-4 w-full rounded border border-neutral-300 p-2"
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-[140px_1fr] sm:items-start">
        <label
          htmlFor="wd-points"
          className="sm:pt-2"
        >
          Points
        </label>

        <input
          id="wd-points"
          type="number"
          min={0}
          value={draft.points}
          disabled={!canManage}
          onChange={(e) =>
            updateField({
              points: Number(e.target.value),
            })
          }
          className="w-full rounded border border-neutral-300 p-2"
        />

        <label
          htmlFor="wd-group"
          className="sm:pt-2"
        >
          Assignment Group
        </label>

        <select
          id="wd-group"
          value={draft.group ?? "ASSIGNMENTS"}
          disabled={!canManage}
          onChange={(e) =>
            updateField({ group: e.target.value })
          }
          className="w-full rounded border border-neutral-300 bg-white p-2"
        >
          <option value="ASSIGNMENTS">ASSIGNMENTS</option>
          <option value="QUIZZES">QUIZZES</option>
          <option value="EXAMS">EXAMS</option>
        </select>

        <label
          htmlFor="wd-display-grade-as"
          className="sm:pt-2"
        >
          Display Grade as
        </label>

        <select
          id="wd-display-grade-as"
          value={draft.displayGradeAs ?? "Percentage"}
          disabled={!canManage}
          onChange={(e) =>
            updateField({
              displayGradeAs: e.target.value,
            })
          }
          className="w-full rounded border border-neutral-300 bg-white p-2"
        >
          <option value="Percentage">Percentage</option>
          <option value="Points">Points</option>
          <option value="Complete/Incomplete">
            Complete/Incomplete
          </option>
        </select>

        <label
          htmlFor="wd-submission-type"
          className="sm:pt-2"
        >
          Submission Type
        </label>

        <select
          id="wd-submission-type"
          value={draft.submissionType ?? "Online"}
          disabled={!canManage}
          onChange={(e) =>
            updateField({
              submissionType: e.target.value,
            })
          }
          className="w-full rounded border border-neutral-300 bg-white p-2"
        >
          <option value="Online">Online</option>
          <option value="On Paper">On Paper</option>
          <option value="No Submission">
            No Submission
          </option>
        </select>

        <label
          htmlFor="wd-due-date"
          className="sm:pt-2"
        >
          Due
        </label>

        <div>
          <input
            id="wd-due-date"
            type="date"
            value={dateValue(draft.due)}
            disabled={!canManage}
            onChange={(e) =>
              updateField({ due: e.target.value })
            }
            className="w-full rounded border border-neutral-300 p-2"
          />
          {draft.due && !dateValue(draft.due) && (
            <p className="mt-1 text-xs text-gray-500">
              Existing due value: {draft.due}
            </p>
          )}
        </div>

        <label
          htmlFor="wd-available-from"
          className="sm:pt-2"
        >
          Available from
        </label>

        <div>
          <input
            id="wd-available-from"
            type="date"
            value={dateValue(draft.available)}
            disabled={!canManage}
            onChange={(e) =>
              updateField({
                available: e.target.value,
              })
            }
            className="w-full rounded border border-neutral-300 p-2"
          />
          {draft.available && !dateValue(draft.available) && (
            <p className="mt-1 text-xs text-gray-500">
              Existing availability value: {draft.available}
            </p>
          )}
        </div>

        <label
          htmlFor="wd-available-until"
          className="sm:pt-2"
        >
          Until
        </label>

        <input
          id="wd-available-until"
          type="date"
          value={dateValue(draft.until ?? "")}
          disabled={!canManage}
          onChange={(e) =>
            updateField({ until: e.target.value })
          }
          className="w-full rounded border border-neutral-300 p-2"
        />
      </div>

      {error && (
        <p
          role="alert"
          className="mt-3 text-sm text-red-600"
        >
          {error}
        </p>
      )}

      <hr className="my-4" />

      <div className="flex gap-3">
        <Link
          href={`/courses/${cid}/assignments`}
          id="wd-cancel"
          className="rounded border bg-gray-200 px-4 py-2 text-black no-underline"
        >
          Cancel
        </Link>

        {canManage && (
          <button
            type="button"
            onClick={saveAssignment}
            id="wd-save"
            className="rounded bg-red-600 px-4 py-2 text-white"
          >
            Save
          </button>
        )}
      </div>
    </div>
  );
}
