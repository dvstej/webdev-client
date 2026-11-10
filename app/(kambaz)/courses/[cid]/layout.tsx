
"use client";

import { useState, type ReactNode } from "react";
import { useParams } from "next/navigation";
import { FaAlignJustify } from "react-icons/fa6";

import CourseNavigation from "./Navigation";
import Breadcrumb from "./Breadcrumb";
import { useCoursesStore } from "../../store/coursesStore";
import CourseAccessGuard from "./CourseAccessGuard";

export default function CoursesLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  const { cid } = useParams();

  const courseId = typeof cid === "string" ? cid : "";

  // Shared Zustand course data
  const courses = useCoursesStore((state) => state.courses);

  const course = courses.find((c) => c._id === courseId);

  // Local state for navigation visibility
  const [showCourseNav, setShowCourseNav] = useState(true);

  return (
    <div id="wd-courses">
      <h2 className="text-2xl font-semibold text-red-600">
        <button
          type="button"
          aria-label="Toggle course navigation"
          aria-expanded={showCourseNav}
          onClick={() => setShowCourseNav((previous) => !previous)}
          className="me-4 mb-1 inline-flex cursor-pointer align-middle"
          title="Toggle course navigation"
        >
          <FaAlignJustify className="text-xl" />
        </button>

        <Breadcrumb course={course} />
      </h2>

      <hr className="my-3" />

      <div className="flex gap-4">
        {showCourseNav && (
          <div className="hidden w-[140px] shrink-0 md:block">
            <CourseNavigation cid={courseId} />
          </div>
        )}

        <div className="min-w-0 flex-1">
          <CourseAccessGuard>
  {children}
</CourseAccessGuard>
        </div>
      </div>
    </div>
  );
}
