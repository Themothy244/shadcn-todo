import { nanoid } from 'nanoid';
import { useLocalStorage } from "./useLocalStorage";
import type { Task, TaskList, Tags } from "@/types";

export function useTaskManager() {
    const [taskLists, setTaskLists] = useLocalStorage<TaskList[]>("taskLists", []);
    const [tasks, setTasks] = useLocalStorage<Task[]>("tasks", []);
    const [tags, setTags] = useLocalStorage<Tags[]>("tags", []);

    //TASK LIST CRUD
    const addTaskList = (listName: string, tag?: string) => {
        const newList: TaskList = {
            id: nanoid(),
            listName,
            createdAt: new Date().toString(),
            tag,
        };
        setTaskLists((prev) => [...prev, newList]);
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

    //TASK CRUD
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

    //TAG CRUD
    const addTag = (tagName: string) => {
        const newTag: Tags = {
            id: nanoid(),
            tagName,
            createdAt: new Date().toString(),
        };
        setTags((prev) => [...prev, newTag]);
    };

    const deleteTag = (tagId: string) => {
        setTags((prev) => prev.filter((t) => t.id !== tagId))
    }

    const updateTagName = (tagId: string, tagName: string) => {
        setTags((prev) =>
            prev.map((tags) =>
            tags.id === tagId ? { ...tags, tagName } : tags
            )
        )
    }

    return{
        taskLists,
        tasks,
        tags,
        addTaskList,
        deleteList,
        updateTaskListName,
        addTask,
        toggleTask,
        deleteTask,
        updateTaskName,
        updateTaskDueDate,
        addTag,
        deleteTag,
        updateTagName,
    };
}