import { createContext, useContext } from "react"
import { useTaskManager } from "@/hooks/useTaskManager"

type TaskManager = ReturnType<typeof useTaskManager>

const TaskManagerContext = createContext<TaskManager | null>(null)

export function TaskManagerProvider({ children }: { children: React.ReactNode }) {
  const taskManager = useTaskManager()

  return (
    <TaskManagerContext.Provider value={taskManager}>
      {children}
    </TaskManagerContext.Provider>
  )
}

export function useTaskManagerContext() {
  const context = useContext(TaskManagerContext)
  if (!context) {
    throw new Error("useTaskManagerContext must be used inside TaskManagerProvider")
  }
  return context
}
