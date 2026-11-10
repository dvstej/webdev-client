
"use client";

import { useState } from "react";
import CourseCard from "./CourseCard";

import {
  emptyCourse,
  useCoursesStore,
  type Course,
} from "../store/coursesStore";

import { useAccountContext } from "../account/AccountContext";
import { useEnrollmentsStore } from "../store/enrollmentsStore";

export default function Dashboard() {
  // Course store
  const courses = useCoursesStore((state) => state.courses);
  const addCourse = useCoursesStore((state) => state.addCourse);
  const updateCourse = useCoursesStore(
    (state) => state.updateCourse
  );

  // Current signed-in user
  const { currentUser } = useAccountContext();

  // Enrollments store
  const enrollments = useEnrollmentsStore(
    (state) => state.enrollments
  );

  const enroll = useEnrollmentsStore(
    (state) => state.enroll
  );

  const unenroll = useEnrollmentsStore(
    (state) => state.unenroll
  );

  // Dashboard state
  const [showAllCourses, setShowAllCourses] = useState(false);

  const [course, setCourse] = useState<Course>({
    ...emptyCourse,
  });

  // Check if current user is enrolled in a course
  const isEnrolled = (courseId: string) =>
    currentUser
      ? enrollments.some(
          (enrollment) =>
            enrollment.user === currentUser._id &&
            enrollment.course === courseId
        )
      : false;

  // Display all courses or only enrolled courses
  const visibleCourses =
    !currentUser || showAllCourses
      ? courses
      : courses.filter((c) => isEnrolled(c._id));

  return (
    <div id="wd-dashboard">
      {/* Dashboard heading and Enrollments toggle */}
      <div className="mb-3 flex items-center justify-between gap-3">
        <h1
          id="wd-dashboard-title"
          className="text-2xl font-bold"
        >
          Dashboard
        </h1>

        <button
          type="button"
          id="wd-enrollments-toggle"
          onClick={() =>
            setShowAllCourses((previous) => !previous)
          }
          className="rounded bg-blue-600 px-4 py-2 text-sm font-medium text-white"
        >
          {showAllCourses
            ? "My Enrollments"
            : "Enrollments"}
        </button>
      </div>

      <hr />

      {/* Course Add and Update buttons */}
      <h5 className="flex flex-wrap items-center gap-2">
        New Course

        <button
          type="button"
          id="wd-add-new-course-click"
          className="rounded bg-blue-600 px-3 py-1.5 text-sm font-medium text-white"
          onClick={() => addCourse(course)}
        >
          Add
        </button>

        <button
          type="button"
          id="wd-update-course-click"
          className="rounded bg-yellow-400 px-3 py-1.5 text-sm font-medium"
          onClick={() => updateCourse(course)}
        >
          Update
        </button>
      </h5>

      {/* Course Name */}
      <label htmlFor="wd-course-name">
        Course Name
      </label>

      <input
        id="wd-course-name"
        className="mb-2 mt-2 block w-full max-w-xl rounded border border-neutral-300 px-3 py-1.5"
        value={course.name}
        onChange={(e) =>
          setCourse({
            ...course,
            name: e.target.value,
          })
        }
      />

      {/* Course Description */}
      <label htmlFor="wd-course-description">
        Description
      </label>

      <textarea
        id="wd-course-description"
        className="mb-3 block w-full max-w-xl rounded border border-neutral-300 px-3 py-1.5"
        rows={3}
        value={course.description}
        onChange={(e) =>
          setCourse({
            ...course,
            description: e.target.value,
          })
        }
      />

      {/* On Your Own */}
      <h3>On Your Own</h3>

      <label htmlFor="wd-course-own-number">
        Course Number
      </label>

      <input
        id="wd-course-own-number"
        className="mb-2 block w-full max-w-xl rounded border border-neutral-300 px-3 py-1.5"
        value={course.number}
        onChange={(e) =>
          setCourse({
            ...course,
            number: e.target.value,
          })
        }
      />

      <label htmlFor="wd-course-start-date">
        Start Date
      </label>

      <input
        id="wd-course-start-date"
        type="date"
        className="mb-3 block w-full max-w-xl rounded border border-neutral-300 px-3 py-1.5"
        value={course.startDate}
        onChange={(e) =>
          setCourse({
            ...course,
            startDate: e.target.value,
          })
        }
      />

      {/* With AI */}
      <h3>With AI</h3>

      <label htmlFor="wd-course-number">
        Sample Course Number
      </label>

      <input
        id="wd-course-number"
        className="mb-3 block w-full max-w-xl rounded border border-neutral-300 px-3 py-1.5"
        value={course.number}
        onChange={(e) =>
          setCourse({
            ...course,
            number: e.target.value,
          })
        }
      />

      <hr />

      {/* Published Courses */}
      <h2 id="wd-dashboard-published">
        Published Courses ({visibleCourses.length})
      </h2>

      <hr />

      {/* Course Cards */}
      <div
        id="wd-dashboard-courses"
        className="grid grid-cols-1 gap-8 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4"
      >
        {visibleCourses.map((c) => {
          const enrolled = isEnrolled(c._id);

          return (
            <div key={c._id}>
              <CourseCard
                course={c}
                onEdit={() => setCourse({ ...c })}
              />

              {/* Enrollment button */}
              {currentUser && (
                <button
                  type="button"
                  onClick={() => {
                    if (enrolled) {
                      unenroll(currentUser._id, c._id);
                    } else {
                      enroll(currentUser._id, c._id);
                    }
                  }}
                  className={`mt-2 rounded px-4 py-2 text-sm font-medium text-white ${
                    enrolled
                      ? "bg-red-600"
                      : "bg-green-600"
                  }`}
                >
                  {enrolled
                    ? "Unenroll"
                    : "Enroll"}
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
