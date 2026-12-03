
"use client";

import { create } from "zustand";
import { api } from "../api";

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

type Store={ assignments:Assignment[]; load:()=>Promise<void>; addAssignment:(row:Omit<Assignment,"_id">)=>Promise<void>; deleteAssignment:(id:string)=>Promise<void>; updateAssignment:(row:Assignment)=>Promise<void>;  };
export const useAssignmentsStore=create<Store>((set)=>({
 assignments:[],load:async()=>set({assignments:await api("/api/assignments")}),
 addAssignment:async(row)=>{const saved=await api<Assignment>("/api/assignments","POST",row);set(st=>({assignments:[...st.assignments,saved]}));},
 deleteAssignment:async(id)=>{await api(`/api/assignments/${id}`,"DELETE");set(st=>({assignments:st.assignments.filter(x=>x._id!==id)}));},
 updateAssignment:async(row)=>{const saved=await api<Assignment>(`/api/assignments/${row._id}`,"PUT",row);set(st=>({assignments:st.assignments.map(x=>x._id===row._id?saved:x)}));},
 
}));
