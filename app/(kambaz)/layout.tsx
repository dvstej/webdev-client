import "../globals.css";

import type { ReactNode } from "react";
import KambazNavigation from "./Navigation";
import { AccountProvider } from "./account/AccountContext";
import "./kambaz.css";
import DataProvider from "./DataProvider";

export default function KambazLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
        <AccountProvider><DataProvider>
      <div id="wd-kambaz" className="font-sans">
        <KambazNavigation />

        <div className="wd-main-content-offset p-3">
          {children}
        </div>
      </div>
    </DataProvider></AccountProvider>
  );
}

