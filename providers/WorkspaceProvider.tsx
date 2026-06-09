"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import {
  mockCurrentUser,
  mockWorkspaces,
  type CurrentUser,
  type Workspace,
} from "@/lib/mock-data";

type WorkspaceContextType = {
  workspaces: Workspace[];
  selectedWorkspace: Workspace;
  currentUser: CurrentUser;
  selectWorkspace: (id: string) => void;
  addWorkspace: (name: string) => void;
};

const WorkspaceContext = createContext<WorkspaceContextType | undefined>(
  undefined
);

export function WorkspaceProvider({ children }: { children: React.ReactNode }) {
  const [workspaces, setWorkspaces] = useState<Workspace[]>(mockWorkspaces);
  const [selectedId, setSelectedId] = useState<string>(mockWorkspaces[0].id);

  const selectWorkspace = useCallback((id: string) => {
    setSelectedId(id);
  }, []);

  const addWorkspace = useCallback((name: string) => {
    const newWorkspace: Workspace = {
      id: `ws-${Date.now()}`,
      name,
      logo: "",
      role: "Owner",
      plan: "Free",
    };
    setWorkspaces((prev) => [...prev, newWorkspace]);
    setSelectedId(newWorkspace.id);
  }, []);

  const selectedWorkspace = useMemo(
    () => workspaces.find((w) => w.id === selectedId) ?? workspaces[0],
    [workspaces, selectedId]
  );

  const value = useMemo<WorkspaceContextType>(
    () => ({
      workspaces,
      selectedWorkspace,
      currentUser: mockCurrentUser,
      selectWorkspace,
      addWorkspace,
    }),
    [workspaces, selectedWorkspace, selectWorkspace, addWorkspace]
  );

  return (
    <WorkspaceContext.Provider value={value}>
      {children}
    </WorkspaceContext.Provider>
  );
}

export function useWorkspace() {
  const context = useContext(WorkspaceContext);
  if (context === undefined) {
    throw new Error("useWorkspace must be used within a WorkspaceProvider");
  }
  return context;
}
