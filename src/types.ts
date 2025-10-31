export type Task = {
    id: string
    taskName: string
    dueDate?: string
    tag?: string
    completed: boolean
    listId: string
    createdAt: string
}

export type TaskList = {
    id: string
    listName: string
    createdAt: string
}