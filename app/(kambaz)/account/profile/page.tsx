
"use client";

import { useEffect, useState } from "react";
import {api} from "../../api";
import { useRouter } from "next/navigation";

import {
  useAccountContext,
  type User,
} from "../AccountContext";

export default function Profile() {
  const [profile, setProfile] = useState<User | null>(null);

  const { currentUser, setCurrentUser } = useAccountContext();

  const router = useRouter();

  // Load the current user into local profile state
  useEffect(() => {
    if (!currentUser) {
      router.push("/account/signin");
      return;
    }

    setProfile(currentUser);
  }, [currentUser, router]);

  // Sign out
  const signout = async () => {
    await api("/api/users/signout","POST");
    sessionStorage.removeItem("kambaz-token");
    setCurrentUser(null);
    router.push("/account/signin");
  };

  if (!currentUser || !profile) return null;

  return (
    <div
      id="wd-profile-screen"
      className="max-w-lg space-y-3 p-4"
    >
      <h3 className="text-2xl font-semibold">
        Profile
      </h3>

      {/* Textbook Example - Username */}
      <div>
        <label
          htmlFor="wd-username"
          className="mb-1 block font-medium"
        >
          Username
        </label>

        <input
          id="wd-username"
          type="text"
          value={profile.username}
          onChange={(e) =>
            setProfile({
              ...profile,
              username: e.target.value,
            })
          }
          className="w-full rounded border border-neutral-300 px-3 py-2"
        />
      </div>

      {/* On Your Own - Remaining Profile Fields */}
      <h4 className="text-lg font-semibold">
        On Your Own
      </h4>

      <div>
        <label
          htmlFor="wd-password"
          className="mb-1 block font-medium"
        >
          Password
        </label>

        <input
          id="wd-password"
          type="password"
          value={profile.password}
          onChange={(e) =>
            setProfile({
              ...profile,
              password: e.target.value,
            })
          }
          className="w-full rounded border border-neutral-300 px-3 py-2"
        />
      </div>

      <div>
        <label
          htmlFor="wd-first-name"
          className="mb-1 block font-medium"
        >
          First Name
        </label>

        <input
          id="wd-first-name"
          type="text"
          value={profile.firstName}
          onChange={(e) =>
            setProfile({
              ...profile,
              firstName: e.target.value,
            })
          }
          className="w-full rounded border border-neutral-300 px-3 py-2"
        />
      </div>

      <div>
        <label
          htmlFor="wd-last-name"
          className="mb-1 block font-medium"
        >
          Last Name
        </label>

        <input
          id="wd-last-name"
          type="text"
          value={profile.lastName}
          onChange={(e) =>
            setProfile({
              ...profile,
              lastName: e.target.value,
            })
          }
          className="w-full rounded border border-neutral-300 px-3 py-2"
        />
      </div>

      <div>
        <label
          htmlFor="wd-email"
          className="mb-1 block font-medium"
        >
          Email
        </label>

        <input
          id="wd-email"
          type="email"
          value={profile.email}
          onChange={(e) =>
            setProfile({
              ...profile,
              email: e.target.value,
            })
          }
          className="w-full rounded border border-neutral-300 px-3 py-2"
        />
      </div>

      {/* With AI - Controlled Role Select */}
      <h4 className="text-lg font-semibold">
        With AI
      </h4>

      <div>
        <label
          htmlFor="wd-role"
          className="mb-1 block font-medium"
        >
          Role
        </label>

        <select
          id="wd-role"
          value={profile.role}
          onChange={(e) =>
            setProfile({
              ...profile,
              role: e.target.value,
            })
          }
          className="w-full rounded border border-neutral-300 bg-white px-3 py-2"
        >
          <option value="USER">User</option>
          <option value="ADMIN">Admin</option>
          <option value="FACULTY">Faculty</option>
          <option value="STUDENT">Student</option>
        </select>
      </div>

      <button type="button" onClick={async()=>{const saved=await api<User>(`/api/users/${profile._id}`,"PUT",profile);setCurrentUser(saved);}}>Update Profile</button>
      {/* Sign Out */}
      <button
        type="button"
        onClick={signout}
        id="wd-signout-btn"
        className="rounded bg-red-600 px-4 py-2 font-medium text-white"
      >
        Sign out
      </button>
    </div>
  );
}
