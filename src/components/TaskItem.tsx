import type { Task } from "@/types";
import { Button } from "./ui/button";
import { Checkbox } from "./ui/checkbox";
import { Label } from "./ui/label";
import { Tooltip, TooltipContent, TooltipTrigger } from "./ui/tooltip";
import { X } from "lucide-react";

interface TaskItemProps{
    task: Task;
    onToggle: (id: string) => void;
    onDelete: (id: string) => void;
}

export function TaskItem({ task, onToggle, onDelete}: TaskItemProps ) {
    return(
        <div className="">
            <div className="flex justify-between items-center">
                <div className="flex items-center space-x-2 min-w-0">
                    <Checkbox id={task.id} checked={task.completed} onCheckedChange={() => onToggle(task.id)} />
                    <Tooltip>
                        <TooltipTrigger asChild>
                            <Label htmlFor={task.id} className={`truncate block min-w-0 ${task.completed ? "line-through text-gray-500" : ""}`}>{task.taskName}</Label>
                        </TooltipTrigger>
                        <TooltipContent side="top">
                            {task.taskName}
                        </TooltipContent>
                    </Tooltip>
                </div>
                <Button variant={"ghost"} size="icon-sm" onClick={() => onDelete(task.id)}>
                    <X />
                </Button>
            </div>
            {task.dueDate && (
                <div className="text-xs ml-6 text-gray-400">
                    Due: {new Date(task.dueDate).toLocaleDateString(undefined, {
                        weekday: "short",
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                    })}
                </div>
            )}
        </div>
    );
}