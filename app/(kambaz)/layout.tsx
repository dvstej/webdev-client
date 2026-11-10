import "../globals.css";

import type { ReactNode } from "react";
import KambazNavigation from "./Navigation";
import { AccountProvider } from "./account/AccountContext";
import "./kambaz.css";

export default function KambazLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
        <AccountProvider>
      <div id="wd-kambaz" className="font-sans">
        <KambazNavigation />

        <div className="wd-main-content-offset p-3">
          {children}
        </div>
      </div>
    </AccountProvider>
  );
}

