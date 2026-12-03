
"use client";

import {
  createContext,
  useContext,
  useState, useEffect,
  type ReactNode,
} from "react";

import {api} from "../api";
import type usersJson from "../database/users.json";

export type User = (typeof usersJson)[number];

export const emptyUser: User = {
  _id: "",
  username: "",
  password: "",
  firstName: "",
  lastName: "",
  email: "",
  role: "STUDENT",
  loginId: "",
  section: "",
  lastActivity: "",
  totalActivity: "",
};


type AccountContextValue = {
  currentUser: User | null;
  setCurrentUser: (user: User | null) => void;
};

const AccountContext =
  createContext<AccountContextValue | null>(null);

export function AccountProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [currentUser, setCurrentUser] =
    useState<User | null>(null);

  const [ready,setReady]=useState(false);
  useEffect(()=>{api<User>("/api/users/profile","POST").then(setCurrentUser).catch(()=>{}).finally(()=>setReady(true));},[]);
  if(!ready)return null;
  return (
    <AccountContext.Provider
      value={{ currentUser, setCurrentUser }}
    >
      {children}
    </AccountContext.Provider>
  );
}

export function useAccountContext() {
  const value = useContext(AccountContext);

  if (!value) {
    throw new Error(
      "useAccountContext must be used inside AccountProvider"
    );
  }

  return value;
}
