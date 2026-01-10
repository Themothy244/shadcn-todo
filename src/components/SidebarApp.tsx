import { Link } from "react-router-dom";
import { useState } from "react";
import { useTaskManagerContext } from "@/context/TaskManagerContext";
import { Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarHeader, SidebarMenu, SidebarMenuItem, SidebarMenuButton, useSidebar} from "./ui/sidebar";
import { AlertDialog, AlertDialogContent, AlertDialogHeader, AlertDialogTitle, AlertDialogDescription, AlertDialogFooter, AlertDialogCancel, AlertDialogAction} from "./ui/alert-dialog";
import { ListCheck, CalendarDays, CalendarArrowDown, CalendarClock, MenuSquare, Tag, Plus, Trash2} from "lucide-react";
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog";
import { Input } from "./ui/input";
import { Button } from "./ui/button";

const tabs = [
    { title: "Task list", url: "/", icon: ListCheck, },
    { title: "Calendar", url: "/calendar", icon: CalendarDays, },
    { title: "Today", url: "#", icon: CalendarArrowDown, },
    { title: "Due", url: "#", icon: CalendarClock, },
]

export function SidebarApp() {
    const { state } = useSidebar();
    const { tags, addTag, deleteTag, updateTagName } = useTaskManagerContext();
    const [open, setOpen] = useState(false);
    const [tagName, setTagName] = useState("");
    const [showDeleteDialog, setShowDeleteDialog] = useState(false);
    const [tagIdToDelete, setTagIdToDelete] = useState("");

    const handleCreate = () => {
        if(!tagName.trim()) return;
        addTag(tagName.trim());
        setTagName("");
        setOpen(false);
    };

    const handleEditTag = (e: React.FocusEvent<HTMLSpanElement>, tagId: string, oldName: string) => {
        const newName = e.currentTarget.textContent?.trim();
        if (!newName) {
        e.currentTarget.textContent = oldName;
        return;
        }
        if (newName !== oldName) updateTagName(tagId, newName);
    };

    const handleDelete = (tagId: string) => {
        setTagIdToDelete(tagId);
        setShowDeleteDialog(true);
    }

    return(
    <>
        <Sidebar>
            <SidebarHeader>
                <div className="w-full p-2 h-14 border-b-2 flex items-center">
                    <MenuSquare className="h-5 w-5 text-primary" />
                    
                    <h1 className={`mx-2 text-2xl font-bold block ${state === "expanded" ?  "md:block" : "md:hidden"}`}>Menu</h1>
                </div>
            </SidebarHeader>
            <SidebarContent>
                <SidebarGroup>
                    <SidebarGroupLabel>Tabs</SidebarGroupLabel>
                    <SidebarGroupContent>
                        <SidebarMenu>
                            {tabs.map((item) => (
                                <SidebarMenuItem key={item.title}>
                                    <SidebarMenuButton asChild>
                                        <Link to={item.url}>
                                            <item.icon />
                                            <span>{item.title}</span>
                                        </Link>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                            ))}
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>

                <SidebarGroup>
                    <SidebarGroupLabel>Tags</SidebarGroupLabel>
                    <SidebarGroupContent>
                        <SidebarMenu>
                            {tags.map((item) => (
                                <SidebarMenuItem key={item.id}>
                                    <SidebarMenuButton>
                                        <Tag/>
                                        <span
                                            className="truncate cursor-auto"
                                            contentEditable
                                            suppressContentEditableWarning
                                            onBlur={(e) => handleEditTag(e, item.id, item.tagName)}>{item.tagName}
                                        </span>
                                        <Trash2 className="ml-auto cursor-pointer" onClick={() => handleDelete(item.id)}/>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                            ))}
                            <SidebarMenuItem>
                                <Dialog open={open} onOpenChange={setOpen}>
                                    <DialogTrigger asChild>
                                        <SidebarMenuButton>
                                            <Plus/>
                                            <span>Add Tag</span>
                                        </SidebarMenuButton>
                                    </DialogTrigger>
                                    <DialogContent>
                                        <DialogHeader>
                                            <DialogTitle>Create a Tag</DialogTitle>
                                        </DialogHeader>
                                        <Input
                                            placeholder="Enter tag name"
                                            value={tagName}
                                            onChange={(e) => setTagName(e.target.value)}
                                        />
                                        <Button onClick={handleCreate}>Create</Button>
                                    </DialogContent>
                                </Dialog>
                            </SidebarMenuItem>
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>
            </SidebarContent>
            <SidebarFooter />
        </Sidebar>

        <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>Delete this Tag?</AlertDialogTitle>
                        <AlertDialogDescription>
                            This action cannot be undone. All tags used will be permanently deleted.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction
                                onClick={() => {
                                    deleteTag(tagIdToDelete);
                                    setTagIdToDelete("");
                                    setShowDeleteDialog(false);
                                }}
                                >
                                Delete
                            </AlertDialogAction>
                    </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    </>
    )
}
