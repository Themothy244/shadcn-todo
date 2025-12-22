import { nanoid } from 'nanoid';
import { useLocalStorage } from "./useLocalStorage";
import type { Task, TaskList } from "@/types";

export function useTaskManager() {
    const [taskLists, setTaskLists] = useLocalStorage<TaskList[]>("taskLists", [])
    const [tasks, setTasks] = useLocalStorage<Task[]>("tasks", []);

    //CRUD operations
    const addTaskList = (listName: string, tag?: string) => {
        const newList: TaskList = {
            id: nanoid(),
            listName,
            createdAt: new Date().toString(),
            tag,
        };
        setTaskLists((prev) => [...prev, newList]);
    };

    const addTask = (taskName: string, listId: string, dueDate?: string) => {
        const newTask: Task = {
            id: nanoid(),
            taskName,
            dueDate,
            completed: false,
            listId,
            createdAt: new Date().toString(),
        };
        setTasks((prev) => [...prev, newTask]);
    };

    const toggleTask = (taskId: string) => {
        setTasks((prev) => 
            prev.map((task) => 
                task.id === taskId ? { ...task, completed: !task.completed } : task
            )
        );
    };

    const deleteTask = (taskId: string) => {
        setTasks((prev) => prev.filter((t) => t.id !== taskId));
    };

    const deleteList = (listId: string) => {
        setTaskLists((prev) => prev.filter((l) => l.id !== listId))
        setTasks((prev) => prev.filter((t) => t.listId !== listId))
    }

    const updateTaskListName = (listId: string, listName: string) => {
        setTaskLists((prev) =>
            prev.map((list) =>
            list.id === listId ? { ...list, listName } : list
            )
        )
    }

    const updateTaskName = (taskId: string, taskName: string) => {
        setTasks((prev) =>
            prev.map((task) =>
            task.id === taskId ? { ...task, taskName } : task
            )
        )
    }

    const updateTaskDueDate = (taskId: string, dueDate?: string) => {
        setTasks((prev) =>
            prev.map((task) =>
            task.id === taskId ? { ...task, dueDate } : task
            )
        )
    }

    return{
        taskLists,
        tasks,
        addTaskList,
        addTask,
        toggleTask,
        deleteTask,
        deleteList,
        updateTaskListName,
        updateTaskName,
        updateTaskDueDate,
    };
}