
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAccountContext } from "./AccountContext";

export default function AccountNavigation() {
  const { currentUser } = useAccountContext();

  const links = currentUser
    ? (["profile"] as const)
    : (["signin", "signup"] as const);

  const pathname = usePathname() ?? "";

  return (
    <div
      id="wd-account-navigation"
      className="flex flex-col gap-2"
    >
      {links.map((link) => {
        const href = `/account/${link}`;
        const active = pathname === href;

        return (
          <Link
            key={link}
            href={href}
            className={
              active
                ? "font-semibold text-red-600"
                : "text-red-600"
            }
          >
            {link === "signin"
              ? "Signin"
              : link === "signup"
                ? "Signup"
                : "Profile"}
          </Link>
        );
      })}
    </div>
  );
}
