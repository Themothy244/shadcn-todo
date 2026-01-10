import { MoreHorizontal } from "lucide-react";
import { Button } from "./ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuTrigger,  } from "./ui/dropdown-menu";
import { AlertDialog, AlertDialogContent, AlertDialogHeader, AlertDialogTitle, AlertDialogDescription, AlertDialogFooter, AlertDialogCancel, AlertDialogAction} from "./ui/alert-dialog";
import { CreateTaskDialog } from "./CreateTaskDialog";
import { useEffect, useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog";
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "./ui/select";
import type { Tags } from "@/types";

interface TaskMenuDropdownProps {
    listId: string
    tags: Tags[]
    tagId?: string
    onDeleteList: (id: string) => void
    onEditTag: (listId: string, tag?: string) => void
    onAddTask: (listId: string, taskName: string) => void
}

export function TaskMenuDropdown({listId, tags, tagId, onDeleteList, onEditTag, onAddTask}: TaskMenuDropdownProps){
    const [showCreateTaskDialog, setShowCreateTaskDialog] = useState(false);
    const [showEditTagDialog, setShowEditTagDialog] = useState(false);
    const [showDeleteDialog, setShowDeleteDialog] = useState(false);
    const [selectedTag, setSelectedTag] = useState("");

    useEffect(() => {
        if (showEditTagDialog) {
            setSelectedTag(tagId ?? "none");
        }
    }, [showEditTagDialog, tagId]);

    const handleChanges = () => {
        onEditTag(listId, selectedTag === "none" ? undefined : selectedTag);
        setShowEditTagDialog(false);
    }

    return(
        <>
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon-sm" aria-label="Open menu">
                    <MoreHorizontal/>
                </Button>
            </DropdownMenuTrigger>

            <DropdownMenuContent className="" align="end">
                <DropdownMenuGroup>
                    <DropdownMenuItem onSelect={() => setShowCreateTaskDialog(true)}>
                        Add Task...
                    </DropdownMenuItem>
                    <DropdownMenuItem onSelect={() => setShowEditTagDialog(true)}>
                        Edit Tag...
                    </DropdownMenuItem>
                    <DropdownMenuItem onSelect={() => setShowDeleteDialog(true)}>
                        Delete List...
                    </DropdownMenuItem>
                </DropdownMenuGroup>
            </DropdownMenuContent>
        </DropdownMenu>

        <CreateTaskDialog
            listId={listId}
            onCreate={onAddTask}
            open={showCreateTaskDialog}
            onOpenChange={setShowCreateTaskDialog}
        />

        <Dialog open={showEditTagDialog} onOpenChange={setShowEditTagDialog}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Edit Tag</DialogTitle>
                </DialogHeader>
                <Select value={selectedTag} onValueChange={setSelectedTag}>
                    <SelectTrigger className="w-full">
                        <SelectValue placeholder="Select a Tag"/>
                    </SelectTrigger>
                    <SelectContent>
                        <SelectGroup>
                            <SelectLabel>Tags</SelectLabel>
                            {tags.map((tag) => 
                                <SelectItem key={tag.id} value={tag.id}>{tag.tagName}</SelectItem>
                            )}
                            <SelectItem value="none">No Tag</SelectItem>
                        </SelectGroup>
                    </SelectContent>
                </Select>
                <Button onClick={handleChanges}>Save changes</Button>
            </DialogContent>
        </Dialog>

        <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
            <AlertDialogContent>
            <AlertDialogHeader>
                <AlertDialogTitle>Delete this list?</AlertDialogTitle>
                <AlertDialogDescription>
                    This action cannot be undone. All tasks in this list will be permanently deleted.
                </AlertDialogDescription>
            </AlertDialogHeader>

            <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction
                onClick={() => {
                    onDeleteList(listId);
                    setShowDeleteDialog(false);
                }}
                >
                Delete
                </AlertDialogAction>
            </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
        </>
    );
}