import { CreateListDialog } from "@/components/CreateListDialog";
import { TaskListCard } from "@/components/TaskListCard";
import { useTaskManagerContext } from "@/context/TaskManagerContext";

export default function TaskPage(){
    const {
        taskLists,
        tasks,
        tags,
        addTaskList,
        addTask,
        toggleTask,
        deleteTask,
        deleteList,
        updateTaskListName,
        updateTaskName,
        updateTaskDueDate,
        updateTaskListTag,
    } = useTaskManagerContext();

    const getTagName = (tagId?: string) => tags.find(t => t.id === tagId)?.tagName

    return(
        <>
          <div className="m-4 columns-[250px] gap-3">
            {taskLists.map((list) => (
              <div key={list.id} className="break-inside-avoid mb-3">
              <TaskListCard
                key = {list.id}
                listId = {list.id}
                listName = {list.listName}
                tagId = {list.tagId}
                tagName = {getTagName(list.tagId)}
                tags={tags}
                tasks = {tasks}
                onAddTask = {addTask}
                onToggleTask = {toggleTask}
                onDeleteTask = {deleteTask}
                onDeleteList = {deleteList}
                onUpdateListName={updateTaskListName}
                onUpdateTaskName={updateTaskName}
                onEditTag={updateTaskListTag}
                onUpdateTaskDueDate={updateTaskDueDate}
              />
              </div>
            ))}
          </div>
          <div className="fixed right-6 bottom-8">
            <CreateListDialog tags={tags} onCreate={addTaskList} />
          </div>
        </>
    );
}