import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Plus } from "lucide-react";
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "./ui/select";
import type { Tags } from "@/types";

interface CreateListDialogProps{
    tags: Tags[]
    onCreate: (listName: string, tag?: string ) => void
}

export function CreateListDialog({tags, onCreate}: CreateListDialogProps){
    const [open, setOpen] = useState(false);
    const [listName, setListName] = useState("");
    const [tagId, setTagId] = useState<string | undefined>(undefined);

    const handleCreate = () => {
        if(!listName.trim()) return;
        onCreate(listName.trim(), tagId);
        setListName("");
        setTagId("");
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

                <Select value={tagId} onValueChange={setTagId}>
                    <SelectTrigger className="w-full">
                        <SelectValue placeholder="Select a Tag"/>
                    </SelectTrigger>
                    <SelectContent>
                        <SelectGroup>
                            <SelectLabel>Tags</SelectLabel>
                            {tags.map((tag) =>
                                <SelectItem key={tag.id} value={tag.id}>{tag.tagName}</SelectItem>
                            )}
                        </SelectGroup>
                    </SelectContent>
                </Select>
                <Button onClick={handleCreate}>Create</Button>
            </DialogContent>
        </Dialog>
    );
}