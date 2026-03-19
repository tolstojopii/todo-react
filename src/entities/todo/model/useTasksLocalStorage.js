const useTasksLocalStorage = () => {
    const savedTasks = localStorage.getItem("ZADA4I");

    const saveTasks = (tasks) => {
        localStorage.setItem("ZADA4I", JSON.stringify(tasks));
    }

    return {
        savedTasks: savedTasks ? JSON.parse(savedTasks) : null,
        saveTasks,
    }
}

export default useTasksLocalStorage