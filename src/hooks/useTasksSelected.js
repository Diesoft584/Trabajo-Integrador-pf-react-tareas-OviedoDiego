import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useTasks } from "../context/TaskContext";
import { taskSelectedMockup } from "../mockup/taskSelectedMockup";

export function useTasksSelected() {
  const { id } = useParams();
  const { tasks, taskSelected, setTaskSelected } = useTasks();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const found = tasks.find((t) => t._id === id);
    setTaskSelected(found || taskSelectedMockup);
  }, [id, tasks, setTaskSelected]);

  return { id, taskSelected, open, setOpen };
}
