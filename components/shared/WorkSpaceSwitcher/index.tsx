"use client";

/**
 * WorkSpaceSwitcher
 *
 * Workspace/tenant switcher driven by local mock state (WorkspaceProvider).
 * No backend — switching and "create" mutate in-memory state only.
 */

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import { useWorkspace } from "@/providers/WorkspaceProvider";
import { Check, ChevronsUpDown, Plus } from "lucide-react";
import { useState } from "react";
import Modal from "../Modal/Modal";

const generateAvatarFallback = (name: string): string =>
  name
    .split(" ")
    .map((word) => word.charAt(0))
    .join("")
    .toUpperCase()
    .slice(0, 2);

export function WorkSpaceSwitcher() {
  const { isMobile } = useSidebar();
  const { workspaces, selectedWorkspace, selectWorkspace, addWorkspace } =
    useWorkspace();

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newName, setNewName] = useState("");

  const handleCreate = () => {
    const name = newName.trim();
    if (!name) return;
    addWorkspace(name);
    setNewName("");
    setIsDialogOpen(false);
  };

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton
              size="lg"
              className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground data-[state=open]:border-white/20 text-sidebar-foreground h-14 transition-all duration-200 hover:bg-sidebar-accent hover:border-white/20 rounded-xl border border-white/10"
            >
              <Avatar className="rounded-lg h-9 w-9">
                <AvatarImage
                  className="rounded-lg object-cover"
                  src={selectedWorkspace.logo}
                />
                <AvatarFallback className="rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
                  <span className="text-xs">
                    {generateAvatarFallback(selectedWorkspace.name)}
                  </span>
                </AvatarFallback>
              </Avatar>
              <div className="grid flex-1 text-left text-sm leading-tight gap-0.5">
                <span className="truncate font-semibold text-[15px] text-sidebar-accent-foreground">
                  {selectedWorkspace.name}
                </span>
                <span className="truncate text-xs capitalize opacity-70">
                  {selectedWorkspace.role}
                </span>
              </div>
              <ChevronsUpDown className="ml-auto size-4 opacity-50" />
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            className="w-(--radix-dropdown-menu-trigger-width) min-w-60 p-2"
            align="start"
            side={isMobile ? "bottom" : "right"}
          >
            <div className="px-2 py-1.5 text-xs font-medium text-muted-foreground">
              Switch Workspace
            </div>
            {workspaces.map((workspace) => (
              <DropdownMenuItem
                key={workspace.id}
                className="cursor-pointer p-3 rounded-md my-1"
                onSelect={() => selectWorkspace(workspace.id)}
              >
                <span className="flex-1">{workspace.name}</span>
                <Badge variant="outline" className="capitalize">
                  <small>{workspace.role}</small>
                </Badge>
                {workspace.id === selectedWorkspace.id && (
                  <Check className="ml-1 size-4" />
                )}
              </DropdownMenuItem>
            ))}
            <div className="h-px bg-border my-2" />
            <DropdownMenuItem
              onSelect={(e) => {
                e.preventDefault();
                setIsDialogOpen(true);
              }}
              className="cursor-pointer p-3 rounded-md my-1 justify-center flex border-dashed border bg-muted/30 hover:bg-muted/50"
            >
              <Plus className="w-4 h-4 mr-2" />
              <span className="font-medium">Create New Workspace</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>

      <Modal
        title="Create new workspace"
        description="Add a new workspace (mock — stored in memory only)."
        isOpen={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
        className="sm:max-w-md"
      >
        <div className="flex flex-col gap-4 py-2">
          <div className="flex flex-col gap-2">
            <Label htmlFor="workspace-name">Workspace name</Label>
            <Input
              id="workspace-name"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="e.g. Stark Industries"
              onKeyDown={(e) => e.key === "Enter" && handleCreate()}
            />
          </div>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleCreate} disabled={!newName.trim()}>
              Create
            </Button>
          </div>
        </div>
      </Modal>
    </SidebarMenu>
  );
}
