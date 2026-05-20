// Changes Made
// - Migrated "CreateTaskDialogProps" into TaskTypes.ts file

import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import type { CreateTaskDialogProps } from "@/types/TaskTypes";

export function CreateTaskDialog({ listId, onCreate, open, onOpenChange }: CreateTaskDialogProps) {
    const [taskName, setTaskName] = useState("");
    const [dueDate, setDueDate] = useState("");

    const handleCreate = () => {
        if(!taskName.trim()) return;
        onCreate(taskName, listId, dueDate);
        setTaskName("");
        setDueDate("");
        if (onOpenChange) onOpenChange(false);
    }

    return(
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>New Task</DialogTitle>
                </DialogHeader>
                <Input placeholder="Task Name" value={taskName} onChange={(e) => setTaskName(e.target.value)} />
                <Input placeholder="Due Date (optional)" type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)}/>
                <Button onClick={handleCreate}>Create</Button>
            </DialogContent>
        </Dialog>
    );
}