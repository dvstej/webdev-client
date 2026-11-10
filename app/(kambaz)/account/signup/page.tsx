
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { useAccountContext } from "../AccountContext";

export default function Signup() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const { setCurrentUser } = useAccountContext();

  const router = useRouter();

  const signup = () => {
    // Do not allow empty username or password
    if (!username.trim() || !password.trim()) {
      return;
    }

    // Create a new student and sign them in
    setCurrentUser({
      _id: crypto.randomUUID(),
      username: username.trim(),
      password,
      firstName: "",
      lastName: "",
      email: "",
      role: "STUDENT",
      loginId: "",
      section: "",
      lastActivity: "",
      totalActivity: "",
    });

    // Navigate to Profile
    router.push("/account/profile");
  };

  return (
    <div
      id="wd-signup-screen"
      className="mx-auto max-w-md space-y-3 p-4"
    >
      <h3 className="text-2xl font-semibold">
        Sign up
      </h3>

      {/* Username */}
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
          placeholder="username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="w-full rounded border border-neutral-300 px-3 py-2"
        />
      </div>

      {/* Password */}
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
          placeholder="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full rounded border border-neutral-300 px-3 py-2"
        />
      </div>

      {/* Sign Up Button */}
      <button
        type="button"
        id="wd-signup-btn"
        onClick={signup}
        className="w-full rounded bg-blue-600 px-4 py-2 font-medium text-white"
      >
        Sign up
      </button>

      {/* Sign In Link */}
      <Link
        href="/account/signin"
        id="wd-signin-link"
        className="block text-blue-600 underline"
      >
        Sign in
      </Link>
    </div>
  );
}
