import Link from "next/link";
import * as db from "../../../../database";

export default async function AssignmentEditor({
  params,
}: {
  params: Promise<{ cid: string; aid: string }>;
}) {
  const { cid, aid } = await params;

  const assignment = db.assignments.find(
    (a) => a._id === aid && a.course === cid
  );

  return (
    <div id="wd-assignments-editor" className="p-4">

      <label htmlFor="wd-name">Assignment Name</label>
      <br />
      <input
        id="wd-name"
        defaultValue={assignment?.title ?? ""}
        className="mb-3 w-full rounded border p-2"
      />

      {/* With AI */}
      <p id="wd-assignment-id" className="mb-3 text-sm text-gray-600">
        Assignment id: {aid}
      </p>

      <br />

      <label htmlFor="wd-description">Description</label>
      <br />
      <textarea
        id="wd-description"
        defaultValue={assignment?.description ?? ""}
        rows={8}
        className="mb-4 w-full rounded border p-2"
      />

      <table className="border-separate border-spacing-3">
        <tbody>
          <tr>
            <td align="right">
              <label htmlFor="wd-points">Points</label>
            </td>
            <td>
              <input
                id="wd-points"
                type="number"
                defaultValue={assignment?.points ?? 100}
                className="rounded border p-2"
              />
            </td>
          </tr>

          <tr>
            <td align="right">
              <label htmlFor="wd-group">Assignment Group</label>
            </td>
            <td>
              <select id="wd-group" defaultValue="ASSIGNMENTS">
                <option value="ASSIGNMENTS">ASSIGNMENTS</option>
                <option value="QUIZZES">QUIZZES</option>
                <option value="EXAMS">EXAMS</option>
              </select>
            </td>
          </tr>

          <tr>
            <td align="right">
              <label htmlFor="wd-display-grade-as">
                Display Grade as
              </label>
            </td>
            <td>
              <select id="wd-display-grade-as" defaultValue="Percentage">
                <option>Percentage</option>
                <option>Points</option>
                <option>Complete/Incomplete</option>
              </select>
            </td>
          </tr>

          <tr>
            <td align="right">
              <label htmlFor="wd-submission-type">
                Submission Type
              </label>
            </td>
            <td>
              <select id="wd-submission-type" defaultValue="Online">
                <option>Online</option>
                <option>On Paper</option>
                <option>No Submission</option>
              </select>
            </td>
          </tr>

          <tr>
            <td align="right">
              <label htmlFor="wd-due-date">Due</label>
            </td>
            <td>
              <input
                type="date"
                id="wd-due-date"
                defaultValue={assignment?.due ?? ""}
                className="rounded border p-2"
              />
            </td>
          </tr>

          <tr>
            <td align="right">
              <label htmlFor="wd-available-from">
                Available from
              </label>
            </td>
            <td>
              <input
                type="date"
                id="wd-available-from"
                defaultValue={assignment?.available ?? ""}
                className="rounded border p-2"
              />
            </td>
          </tr>

          <tr>
            <td align="right">
              <label htmlFor="wd-available-until">
                Until
              </label>
            </td>
            <td>
              <input
                type="date"
                id="wd-available-until"
                className="rounded border p-2"
              />
            </td>
          </tr>
        </tbody>
      </table>

      <hr className="my-4" />

      <div className="flex gap-3">
        <Link
          href={`/courses/${cid}/assignments`}
          id="wd-cancel"
          className="rounded border bg-gray-200 px-4 py-2 text-black no-underline"
        >
          Cancel
        </Link>

        <Link
          href={`/courses/${cid}/assignments`}
          id="wd-save"
          className="rounded bg-red-600 px-4 py-2 text-white no-underline"
        >
          Save
        </Link>
      </div>
    </div>
  );
}