"use client";
import {create} from "zustand";import {api} from "../api";
export type Enrollment={_id:string;user:string;course:string};
export const useEnrollmentsStore=create<{enrollments:Enrollment[];load:()=>Promise<void>;enroll:(u:string,c:string)=>Promise<void>;unenroll:(u:string,c:string)=>Promise<void>}>((set,get)=>({enrollments:[],load:async()=>set({enrollments:await api("/api/enrollments")}),enroll:async(u,c)=>{await api(`/api/users/${u}/courses/${c}`,"POST");await get().load();},unenroll:async(u,c)=>{await api(`/api/users/${u}/courses/${c}`,"DELETE");await get().load();}}));
