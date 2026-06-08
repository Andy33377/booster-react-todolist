import { Button } from "@mui/material";
import type { TodolistType } from "../App";
import AddItemForm from "./AddItemForm";
import DeleteIcon from "@mui/icons-material/Delete";

type Props = {
  todolist: TodolistType;
  addTask: (todolistId: number, title: string) => void;
  removeTask: (todolistId: number, taskId: number) => void;
  changeStatus: (todolistId: number, taskId: number, isDone: boolean) => void;
  filter: "all" | "active" | "completed";
};

export default function Todolist({
  todolist,
  addTask,
  removeTask,
  changeStatus,
  filter,
}: Props) {
  let filteredTasks = todolist.tasks;

  if (filter === "active") {
    filteredTasks = todolist.tasks.filter((task) => !task.isDone);
  }

  if (filter === "completed") {
    filteredTasks = todolist.tasks.filter((task) => task.isDone);
  }

  return (
    <div style={{ padding: 20 }}>
      <h2>{todolist.title}</h2>
      {/* INPUT СОЗДАНИЯ TASK */}
      <AddItemForm onAddItem={(title: string) => addTask(todolist.id, title)} />
      <ul>
        {filteredTasks.map((task) => (
          <li key={task.id}>
            <input
              type="checkbox"
              checked={task.isDone}
              onChange={(e) =>
                changeStatus(todolist.id, task.id, e.target.checked)
              }
            />

            <span
              style={{
                textDecoration: task.isDone ? "line-through" : "none",
                margin: "0 10px",
              }}
            >
              {task.title}
            </span>

            <Button
              variant="text"
              onClick={() => removeTask(todolist.id, task.id)}
            >
              <DeleteIcon />
            </Button>
          </li>
        ))}
      </ul>
    </div>
  );
}
