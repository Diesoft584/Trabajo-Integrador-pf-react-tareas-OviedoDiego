import { useEffect, useMemo } from "react";
import { useParams } from "react-router-dom";
import { useTasks } from "../context/TaskContext";

export function useTasksSelected() {
  const { id } = useParams();
  const { tasks, setTaskSelected, loading } = useTasks();

  const selected = useMemo(
    () => tasks.find((t) => t._id === id) || null,
    [tasks, id]
  );

  useEffect(() => {
    setTaskSelected(selected);
  }, [selected, setTaskSelected]);

  const resolved = !loading;

  return { taskSelected: selected, id, loading, resolved };
}
