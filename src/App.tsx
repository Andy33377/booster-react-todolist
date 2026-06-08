import { useReducer, useState } from "react";
import Todolist from "./components/Todolist";
import AddItemForm from "./components/AddItemForm";
import { Button } from "@mui/material";
import { todolistReducer } from "./model/todolist-reducer";

export type Task = {
  id: number;
  title: string;
  isDone: boolean;
};

export type TodolistType = {
  id: number;
  title: string;
  tasks: Task[];
};

type FilterType = "all" | "active" | "completed";

export default function App() {
  const [todolists, dispatch] = useReducer(todolistReducer, [
    {
      id: 1,
      title: "What to learn",
      tasks: [
        { id: 1, title: "HTML&CSS", isDone: true },
        { id: 2, title: "JS", isDone: true },
        { id: 3, title: "React", isDone: false },
      ],
    },
  ]);

  const [filter, setFilter] = useState<FilterType>("all");

  // ADD TODOLIST
  const addTodolist = (title: string) => {
    dispatch({
      type: "add_todolist",
      payload: {
        title,
      },
    });
  };

  // ADD TASK
  const addTask = (todolistId: number, title: string) => {
    dispatch({
      type: "add_task",
      payload: {
        todolistId,
        title,
      },
    });
  };

  // REMOVE TASK
  const removeTask = (todolistId: number, taskId: number) => {
    dispatch({
      type: "remove_task",
      payload: {
        todolistId,
        taskId,
      },
    });
  };

  // CHANGE STATUS
  const changeStatus = (
    todolistId: number,
    taskId: number,
    isDone: boolean,
  ) => {
    dispatch({
      type: "change_task_status",
      payload: {
        todolistId,
        taskId,
        isDone,
      },
    });
  };

  return (
    <div style={{ padding: "20px", maxWidth: "400px" }}>
      {/* CREATE TODOLIST */}
      <AddItemForm onAddItem={addTodolist} />

      {todolists.map((list) => (
        <Todolist
          key={list.id}
          todolist={list}
          addTask={addTask}
          removeTask={removeTask}
          changeStatus={changeStatus}
          filter={filter}
        />
      ))}

      <Button
        variant={filter === "all" ? "contained" : "outlined"}
        onClick={() => setFilter("all")}
      >
        All
      </Button>

      <Button
        variant={filter === "active" ? "contained" : "outlined"}
        onClick={() => setFilter("active")}
      >
        Active
      </Button>

      <Button
        variant={filter === "completed" ? "contained" : "outlined"}
        onClick={() => setFilter("completed")}
      >
        Completed
      </Button>
    </div>
  );
}

//
