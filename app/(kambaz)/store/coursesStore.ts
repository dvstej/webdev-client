
"use client";

import { create } from "zustand";
import { api } from "../api";
import type coursesJson from "../database/courses.json";

export type Course = (typeof coursesJson)[number];

const emptyCourse: Course = {
  _id: "0",
  name: "New Course",
  number: "New Number",
  startDate: "2023-09-10",
  endDate: "2023-12-15",
  department: "D123",
  credits: 4,
  description: "New Description",
  image: "/images/reactjs.jpg",
  term: "Fall 2026",

};

type Store={ courses:Course[]; load:()=>Promise<void>; addCourse:(row:Course)=>Promise<void>; deleteCourse:(id:string)=>Promise<void>; updateCourse:(row:Course)=>Promise<void>;  };
export const useCoursesStore=create<Store>((set)=>({
 courses:[],load:async()=>set({courses:await api("/api/courses")}),
 addCourse:async(row)=>{const saved=await api<Course>("/api/courses","POST",row);set(st=>({courses:[...st.courses,saved]}));},
 deleteCourse:async(id)=>{await api(`/api/courses/${id}`,"DELETE");set(st=>({courses:st.courses.filter(x=>x._id!==id)}));},
 updateCourse:async(row)=>{const saved=await api<Course>(`/api/courses/${row._id}`,"PUT",row);set(st=>({courses:st.courses.map(x=>x._id===row._id?saved:x)}));},
 
}));
export { emptyCourse };
