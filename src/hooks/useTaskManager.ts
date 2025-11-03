import { useLocalStorage } from "./useLocalStorage";
import type { Task, TaskList } from "@/types";

export function useTaskManager() {
    const [taskLists, setTaskLists] = useLocalStorage<TaskList[]>("taskLists", [])
    const [tasks, setTasks] = useLocalStorage<Task[]>("tasks", []);

    //CRUD operations
    const addTaskList = (listName: string) => {
        const newList: TaskList = {
            id: crypto.randomUUID(),
            listName,
            createdAt: new Date().toString(),
        };
        setTaskLists((prev) => [...prev, newList]);
    };

    const addTask = (taskName: string, listId: string, dueDate?: string, tag?: string) => {
        const newTask: Task = {
            id: crypto.randomUUID(),
            taskName,
            dueDate,
            tag,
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

    return{
        taskLists,
        tasks,
        addTaskList,
        addTask,
        toggleTask,
        deleteTask,
        deleteList,
    };
}