import type { Tags } from "./TagsTypes"

export type Task = {
    id: string
    taskName: string
    dueDate?: string
    completed: boolean
    listId: string
    createdAt: string
}

export type TaskList = {
    id: string
    listName: string
    createdAt: string
    tagId?: string
}

export interface TaskMenuDropdownProps {
    listId: string
    tags: Tags[]
    tagId?: string
    onDeleteList: (id: string) => void
    onEditTag: (listId: string, tag?: string) => void
    onAddTask: (listId: string, taskName: string) => void
}

export interface TaskListCardProps{
    listId: string;
    listName: string;
    tagId?: string;
    tagName?: string
    tags: Tags[]
    tasks: Task[];
    onAddTask: (taskName: string, listId: string, dueDate?: string) => void;
    onToggleTask: (taskId: string) => void;
    onDeleteTask: (taskId: string) => void;
    onDeleteList: (listId: string) => void;
    onEditTag: (listId: string,  tag?: string) => void;
    onUpdateListName: (listId: string, name: string) => void
    onUpdateTaskName: (listId: string, name: string) => void
    onUpdateTaskDueDate: (taskId: string, dueDate?: string) => void
}

export interface TaskItemProps{
    task: Task;
    onToggle: (id: string) => void;
    onDelete: (id: string) => void;
    onUpdateTaskName: (listId: string, name: string) => void
    onUpdateTaskDueDate: (taskId: string, dueDate?: string) => void
}

export interface CreateTaskDialogProps{
    listId: string;
    onCreate: (taskName: string, listId: string, dueDate?: string,) => void
    open?: boolean;
    onOpenChange?: (open: boolean) => void
}