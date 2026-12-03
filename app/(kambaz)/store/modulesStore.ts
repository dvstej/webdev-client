
"use client";

import { create } from "zustand";
import { api } from "../api";

export type Lesson = {
  _id: string;
  name: string;
  description: string;
  module: string;
};

export type CourseModule = {
  _id: string;
  name: string;
  description: string;
  course: string;
  lessons?: Lesson[];
  editing?: boolean;
};

type Store={ modules:CourseModule[]; load:(courseId?:string)=>Promise<void>; addModule:(row:{name:string;course:string})=>Promise<void>; deleteModule:(id:string)=>Promise<void>; updateModule:(row:CourseModule)=>Promise<void>; editModule:(id:string)=>void; };
export const useModulesStore=create<Store>((set)=>({
 modules:[],load:async(courseId)=>{const rows=await api<CourseModule[]>(courseId?`/api/courses/${courseId}/modules`:"/api/modules");set(st=>({modules:courseId?[...st.modules.filter(m=>m.course!==courseId),...rows]:rows}));},
 addModule:async(row)=>{const saved=await api<CourseModule>(`/api/courses/${row.course}/modules`,"POST",{description:"",lessons:[],...row});set(st=>({modules:[...st.modules,saved]}));},
 deleteModule:async(id)=>{await api(`/api/modules/${id}`,"DELETE");set(st=>({modules:st.modules.filter(x=>x._id!==id)}));},
 updateModule:async(row)=>{const saved=await api<CourseModule>(`/api/modules/${row._id}`,"PUT",row);set(st=>({modules:st.modules.map(x=>x._id===row._id?saved:x)}));},
 editModule:(id)=>set(st=>({modules:st.modules.map(m=>m._id===id?{...m,editing:true}:m)})),
}));
