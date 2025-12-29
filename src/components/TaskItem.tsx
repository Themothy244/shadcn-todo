import type { Task } from "@/types";
import { Button } from "./ui/button";
import { Checkbox } from "./ui/checkbox";
import { Label } from "./ui/label";
import { Tooltip, TooltipContent, TooltipTrigger } from "./ui/tooltip";
import { X } from "lucide-react";
import { useRef } from "react";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover"
import { Calendar } from "./ui/calendar"
import { CalendarIcon } from "lucide-react"

interface TaskItemProps{
    task: Task;
    onToggle: (id: string) => void;
    onDelete: (id: string) => void;
    onUpdateTaskName: (listId: string, name: string) => void
    onUpdateTaskDueDate: (taskId: string, dueDate?: string) => void
}

export function TaskItem({ task, onToggle, onDelete, onUpdateTaskName, onUpdateTaskDueDate}: TaskItemProps ) {
    const taskRef = useRef<HTMLHeadingElement>(null);

    return(
        <div>
            <div className="flex justify-between items-center">
                <div className="flex items-center space-x-2 min-w-0">
                    <Checkbox id={task.id} className="cursor-pointer" checked={task.completed} onCheckedChange={() => onToggle(task.id)} />
                    <Tooltip>
                        <TooltipTrigger asChild>
                            <div ref={taskRef}
                                contentEditable
                                suppressContentEditableWarning
                                onBlur={() => {
                                    const newName = taskRef.current?.textContent?.trim()
                                    if (newName && newName !== task.taskName) {
                                        onUpdateTaskName(task.id, newName)
                                    }
                                }}>
                                <Label className={`truncate block min-w-0 cursor-auto ${task.completed ? "line-through text-gray-500" : ""}`}>{task.taskName}</Label>
                            </div>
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
            
            <div className="ml-6 mt-1">
                <Popover>
                    <PopoverTrigger asChild>
                        <div className="group inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-primary cursor-pointer">
                            <CalendarIcon className="h-3 w-3" />

                            {task.dueDate ? (
                                <span>
                                    {new Date(task.dueDate).toLocaleDateString(undefined, {
                                        weekday: "short",
                                        month: "short",
                                        day: "numeric",
                                        year: "numeric",
                                    })}
                                </span>
                            ) : (
                                <span>+ Add due date</span>
                            )}

                            {task.dueDate && (
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation()
                                        onUpdateTaskDueDate(task.id, undefined)
                                    }}
                                    className="ml-1 opacity-0 group-hover:opacity-100 transition text-muted-foreground hover:text-red-500"
                                >
                                    <X className="h-3 w-3" />
                                </button>
                            )}
                        </div>
                    </PopoverTrigger>

                    <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                            mode="single"
                            selected={task.dueDate ? new Date(task.dueDate) : undefined}
                            onSelect={(date) => {
                                if (!date) return
                                if (task.completed) return null
                                onUpdateTaskDueDate(task.id, date.toISOString())
                            }}
                        />
                    </PopoverContent>
                </Popover>
            </div>
        </div>
    );
}