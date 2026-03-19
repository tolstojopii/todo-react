import { createContext, useMemo } from "react";
import useTasks from "./useTasks";
import useIncompleteTaskScroll from "./useIncompleteTaskScroll";

export const TasksContext = createContext({});

export const TasksProvider = (props) => {
  const { children } = props;

  const {
    tasks,
    filteredTasks,
    deleteAllTasks,
    deleteTask,
    toggleTaskComplete,
    newTaskTitle,
    setNewTaskTitle,
    searchQuery,
    addTask,
    newTaskInputRef,
    setSearchQuery,
    disappearingTaskId,
    appearingTaskId,
  } = useTasks();

  const { firstIncompleteTaskId, firstIncompleteTaskRef } =
    useIncompleteTaskScroll(tasks);

  const value = useMemo(
    () => ({
      tasks,
      filteredTasks,
      deleteAllTasks,
      deleteTask,
      toggleTaskComplete,
      newTaskTitle,
      setNewTaskTitle,
      searchQuery,
      addTask,
      newTaskInputRef,
      setSearchQuery,
      disappearingTaskId,
      appearingTaskId,
      firstIncompleteTaskId,
      firstIncompleteTaskRef,
    }),
    [tasks,
      filteredTasks,
      deleteAllTasks,
      deleteTask,
      toggleTaskComplete,
      newTaskTitle,
      setNewTaskTitle,
      searchQuery,
      addTask,
      newTaskInputRef,
      setSearchQuery,
      disappearingTaskId,
      appearingTaskId,
      firstIncompleteTaskId,
      firstIncompleteTaskRef,],
  );

  return (
    <TasksContext.Provider
      value={value
        /* tasks,
        filteredTasks,
        firstIncompleteTaskId,
        firstIncompleteTaskRef,
        deleteAllTasks,
        deleteTask,
        toggleTaskComplete,
        newTaskTitle,
        setNewTaskTitle,
        searchQuery,
        addTask,
        newTaskInputRef,
        setSearchQuery,
        appearingTaskId,
        disappearingTaskId, */
      }
    >
      {children}
    </TasksContext.Provider>
  );
};
