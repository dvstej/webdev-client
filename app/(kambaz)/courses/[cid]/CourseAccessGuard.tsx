
"use client";

import { useEffect, type ReactNode } from "react";
import { useParams, useRouter } from "next/navigation";

import { useAccountContext } from "../../account/AccountContext";
import { useEnrollmentsStore } from "../../store/enrollmentsStore";

export default function CourseAccessGuard({
  children,
}: {
  children: ReactNode;
}) {
  const { cid } = useParams();
  const router = useRouter();

  const { currentUser } = useAccountContext();

  const enrollments = useEnrollmentsStore(
    (state) => state.enrollments
  );

  const courseId = typeof cid === "string" ? cid : "";

  const allowed =
    currentUser !== null &&
    enrollments.some(
      (enrollment) =>
        enrollment.user === currentUser._id &&
        enrollment.course === courseId
    );

  useEffect(() => {
    if (!allowed) {
      router.replace("/dashboard");
    }
  }, [allowed, router]);

  if (!allowed) return null;

  return <>{children}</>;
}
