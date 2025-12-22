import { CreateListDialog } from "@/components/CreateListDialog";
import { TaskListCard } from "@/components/TaskListCard";
import { useTaskManager } from "@/hooks/useTaskManager";

export default function TaskPage(){
    const {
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
    } = useTaskManager();

    return(
        <>
          <div className="m-4 columns-[250px] gap-3">
            {taskLists.map((list) => (
              <div key={list.id} className="break-inside-avoid mb-3">
              <TaskListCard
                key = {list.id}
                listId = {list.id}
                listName = {list.listName}
                tag = {list.tag}
                tasks = {tasks}
                onAddTask = {addTask}
                onToggleTask = {toggleTask}
                onDeleteTask = {deleteTask}
                onDeleteList = {deleteList}
                onUpdateListName={updateTaskListName}
                onUpdateTaskName={updateTaskName}
                onUpdateTaskDueDate={updateTaskDueDate}
              />
              </div>
            ))}
          </div>
          <div className="fixed right-6 bottom-8">
            <CreateListDialog onCreate={addTaskList} />
          </div>
        </>
    );
}