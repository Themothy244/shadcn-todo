import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Plus } from "lucide-react";
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "./ui/select";
import { useTaskManager } from "@/hooks/useTaskManager";

interface CreateListDialogProps{
    onCreate: (listName: string, tag?: string ) => void
}

export function CreateListDialog({onCreate}: CreateListDialogProps){
    const [open, setOpen] = useState(false);
    const [listName, setListName] = useState("");
    const [tag, setTag] = useState("");
    const { tags } = useTaskManager();

    const handleCreate = () => {
        if(!listName.trim()) return;
        onCreate(listName.trim(), tag.trim() || undefined);
        setListName("");
        setTag("");
        setOpen(false);
    };

    return(
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <div className="rounded-full w-fit py-5 px-6 bg-neutral-950 hover:bg-neutral-800 text-white border border-border cursor-pointer flex items-center justify-center space-x-1">
                    <Plus className="h-6 w-6" />
                    <h1>Create list</h1>
                </div>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>New Task List</DialogTitle>
                </DialogHeader>
                <Input
                    placeholder="Enter list name"
                    value={listName}
                    onChange={(e) => setListName(e.target.value)}
                />

                <Select value={tag} onValueChange={setTag}>
                    <SelectTrigger className="w-full">
                        <SelectValue placeholder="Select a Tag"/>
                    </SelectTrigger>
                    <SelectContent>
                        <SelectGroup>
                            <SelectLabel>Tags</SelectLabel>
                            {tags.map((tag) =>
                                <SelectItem value={tag.tagName}>{tag.tagName}</SelectItem>
                            )}
                        </SelectGroup>
                    </SelectContent>
                </Select>
                <Button onClick={handleCreate}>Create</Button>
            </DialogContent>
        </Dialog>
    );
}