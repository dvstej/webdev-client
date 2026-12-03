
"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { FaUserCircle } from "react-icons/fa";

import {api} from "../../../../api";

import {
  emptyUser,
  type User,
} from "../../../../account/AccountContext";

import { useEnrollmentsStore } from "../../../../store/enrollmentsStore";

export default function PeopleTable() {
  const { cid } = useParams();

  const courseId = typeof cid === "string" ? cid : "";

  // Users from database
  const [users, setUsers] = useState<User[]>([]);

  useEffect(()=>{api<User[]>("/api/users").then(setUsers).catch(console.error);},[]);
  // Blank user for adding a new person
  const [newUser, setNewUser] = useState<User>({
    ...emptyUser,
  });

  // Get enrollment data from Zustand
  const enrollments = useEnrollmentsStore(
    (state) => state.enrollments
  );

  const enroll = useEnrollmentsStore(
    (state) => state.enroll
  );

  const unenroll = useEnrollmentsStore(
    (state) => state.unenroll
  );

  // Filter users enrolled in this course
  const enrolled = users.filter((user) =>
    enrollments.some(
      (enrollment) =>
        enrollment.user === user._id &&
        enrollment.course === courseId
    )
  );

  // Add a new person and enroll them
  const addPerson = async () => {
    if (!newUser.username.trim() || !courseId) return;

    const user = await api<User>("/api/users","POST",newUser);

    setUsers((current) => [...current, user]);

    await enroll(user._id, courseId);

    setNewUser({ ...emptyUser });
  };

  return (
    <div id="wd-people-table" className="overflow-x-auto">
      <table className="w-full border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-neutral-300">
            <th className="p-2">Name</th>
            <th className="p-2">Login ID</th>
            <th className="p-2">Section</th>
            <th className="p-2">Role</th>
            <th className="p-2">Last Activity</th>
            <th className="p-2">Total Activity</th>
            <th className="p-2">Actions</th>
          </tr>
        </thead>

        <tbody>
          {enrolled.map((user) => (
            <tr
              key={user._id}
              className="odd:bg-neutral-50"
            >
              <td className="wd-full-name p-2 text-nowrap">
                <FaUserCircle className="me-2 inline align-middle text-3xl text-neutral-500" />

                <span className="wd-first-name">
                  {user.firstName}
                </span>{" "}

                <span className="wd-last-name">
                  {user.lastName}
                </span>
              </td>

              <td className="wd-login-id p-2">
                {user.loginId}
              </td>

              <td className="wd-section p-2">
                {user.section}
              </td>

              <td className="wd-role p-2">
                {user.role}
              </td>

              <td className="wd-last-activity p-2">
                {user.lastActivity}
              </td>

              <td className="wd-total-activity p-2">
                {user.totalActivity}
              </td>

              <td className="p-2">
                <button
                  type="button"
                  onClick={() =>
                    unenroll(user._id, courseId)
                  }
                  className="rounded bg-red-600 px-3 py-1 text-sm font-medium text-white"
                >
                  Unenroll
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
