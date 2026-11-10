
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import * as db from "../../database";
import { useAccountContext } from "../AccountContext";

export default function Signin() {
  const [credentials, setCredentials] = useState({
    username: "",
    password: "",
  });

  const { setCurrentUser } = useAccountContext();

  const router = useRouter();

  const signin = () => {
    const user = db.users.find(
      (u) =>
        u.username === credentials.username &&
        u.password === credentials.password
    );

    // Incorrect credentials: stay on Sign In
    if (!user) return;

    // Save signed-in user in React Context
    setCurrentUser(user);

    // Navigate to Dashboard
    router.push("/dashboard");
  };

  return (
    <div
      id="wd-signin-screen"
      className="mx-auto max-w-sm space-y-3 p-4"
    >
      <h3 className="text-xl font-semibold">
        Sign in
      </h3>

      <label
        htmlFor="wd-username"
        className="block text-sm font-medium"
      >
        Username
      </label>

      <input
        id="wd-username"
        type="text"
        placeholder="username"
        value={credentials.username}
        onChange={(e) =>
          setCredentials({
            ...credentials,
            username: e.target.value,
          })
        }
        className="w-full rounded border border-neutral-300 px-3 py-2"
      />

      <label
        htmlFor="wd-password"
        className="block text-sm font-medium"
      >
        Password
      </label>

      <input
        id="wd-password"
        type="password"
        placeholder="password"
        value={credentials.password}
        onChange={(e) =>
          setCredentials({
            ...credentials,
            password: e.target.value,
          })
        }
        className="w-full rounded border border-neutral-300 px-3 py-2"
      />

      <button
        type="button"
        id="wd-signin-btn"
        onClick={signin}
        className="w-full rounded bg-blue-600 px-4 py-2 font-medium text-white"
      >
        Sign in
      </button>

      <Link
        href="/account/signup"
        id="wd-signup-link"
        className="block text-center text-blue-600 underline"
      >
        Sign up
      </Link>
    </div>
  );
}
