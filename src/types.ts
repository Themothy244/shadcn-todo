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
    tag?: string
}