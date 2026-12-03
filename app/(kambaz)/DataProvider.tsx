"use client";
import {useEffect,useState,type ReactNode} from "react";
import {useCoursesStore} from "./store/coursesStore";import {useModulesStore} from "./store/modulesStore";import {useAssignmentsStore} from "./store/assignmentsStore";import {useEnrollmentsStore} from "./store/enrollmentsStore";
export default function DataProvider({children}:{children:ReactNode}){const [ready,setReady]=useState(false);const [error,setError]=useState("");useEffect(()=>{Promise.all([useCoursesStore.getState().load(),useModulesStore.getState().load(),useAssignmentsStore.getState().load(),useEnrollmentsStore.getState().load()]).then(()=>setReady(true)).catch(e=>setError(String(e)));},[]);return error?<p role="alert">{error}</p>:ready?<>{children}</>:<p>Loading Kambaz…</p>;}
