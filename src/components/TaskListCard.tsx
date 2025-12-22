import type { Task } from "@/types";
import { TaskItem } from "./TaskItem";
import { Card, CardContent, CardTitle, CardFooter, CardHeader } from "./ui/card";
import { TaskMenuDropdown } from "./TaskMenuDropdown";
import { Separator } from "./ui/separator";
import { useRef } from "react";

interface TaskListCardProps{
    listId: string;
    listName: string;
    tag?: string;
    tasks: Task[];
    onAddTask: (taskName: string, listId: string, dueDate?: string) => void;
    onToggleTask: (taskId: string) => void;
    onDeleteTask: (taskId: string) => void;
    onDeleteList: (listId: string) => void;
    onUpdateListName: (listId: string, name: string) => void
    onUpdateTaskName: (listId: string, name: string) => void
    onUpdateTaskDueDate: (taskId: string, dueDate?: string) => void
}

export function TaskListCard({
    listId,
    listName,
    tag,
    tasks,
    onAddTask,
    onToggleTask,
    onDeleteTask,
    onDeleteList,
    onUpdateListName,
    onUpdateTaskName,
    onUpdateTaskDueDate,
}: TaskListCardProps){
    const taskInList = tasks.filter((task) => task.listId === listId);
    const titleRef = useRef<HTMLHeadingElement>(null)

    return(
        <Card className="h-fit">
            <CardHeader className="flex justify-between items-center">
                <div className="flex flex-wrap items-center gap-3">
                    <CardTitle className="text-xl font-bold" 
                        ref={titleRef}
                        contentEditable
                        suppressContentEditableWarning
                        onBlur={() => {
                            const newName = titleRef.current?.textContent?.trim()
                            if (newName && newName !== listName) {
                                onUpdateListName(listId, newName)
                            }
                        }}>{listName}
                    </CardTitle>
                    {tag && <span className="text-xs bg-gray-200 px-2 py-0.5 h-fit rounded dark:text-black">{tag}</span>}
                </div>
                <TaskMenuDropdown listId={listId} onDeleteList={onDeleteList} onAddTask={onAddTask}/>
            </CardHeader>
            <div className="px-6">
                <Separator />
            </div>
            <CardContent>
                <div>
                    {taskInList.filter((task) => task.completed === false).map((task) => (
                        <TaskItem key={task.id} task={task} onToggle={onToggleTask} onDelete={onDeleteTask} onUpdateTaskName={onUpdateTaskName} onUpdateTaskDueDate={onUpdateTaskDueDate}/>
                    ))}
                </div>
            </CardContent>

            {taskInList.some((task) => task.completed === true) && (
                <>
                <div className="px-6">
                    <Separator />
                </div>
                <CardFooter>
                    <div id="completed" className="w-full">
                        {taskInList.filter((task) => task.completed === true).map((task) => (
                            <TaskItem key={task.id} task={task} onToggle={onToggleTask} onDelete={onDeleteTask} onUpdateTaskName={onUpdateTaskName} onUpdateTaskDueDate={onUpdateTaskDueDate}/>
                        ))}
                    </div>
                </CardFooter> 
                </>
            )}
        </Card>
    );
}