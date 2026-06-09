"use client";

import { ReactNode } from "react";
import { WorkspaceProvider } from "./WorkspaceProvider";

const AppProvider = ({ children }: { children: ReactNode }) => {
  return <WorkspaceProvider>{children}</WorkspaceProvider>;
};

export default AppProvider;
