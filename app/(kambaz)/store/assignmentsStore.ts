
"use client";

import { create } from "zustand";
import assignmentsJson from "../database/assignments.json";

export type Assignment = {
  _id: string;
  title: string;
  description: string;
  points: number;
  course: string;
  due: string;
  available: string;
  until?: string;
  group?: string;
  displayGradeAs?: string;
  submissionType?: string;
};

type AssignmentsStore = {
  assignments: Assignment[];

  addAssignment: (
    assignment: Omit<Assignment, "_id">
  ) => string;

  updateAssignment: (assignment: Assignment) => void;

  deleteAssignment: (assignmentId: string) => void;
};

export const useAssignmentsStore = create<AssignmentsStore>(
  (set) => ({
    assignments: assignmentsJson as Assignment[],

    addAssignment: (assignment) => {
      const newId = crypto.randomUUID();

      set((state) => ({
        assignments: [
          ...state.assignments,
          {
            ...assignment,
            _id: newId,
          },
        ],
      }));

      return newId;
    },

    
updateAssignment: (assignment) =>
  set((state) => ({
    assignments: state.assignments.map((a) =>
      a._id === assignment._id &&
      a.course === assignment.course
        ? assignment
        : a
    ),
  })),


    deleteAssignment: (assignmentId) =>
      set((state) => ({
        assignments: state.assignments.filter(
          (a) => a._id !== assignmentId
        ),
      })),
  })
);
