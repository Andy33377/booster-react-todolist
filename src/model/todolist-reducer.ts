import type { TodolistType } from "../App";

type AddTodolistAT = {
  type: "add_todolist";
  payload: {
    title: string;
  };
};

type DeleteTodolistAT = {
  type: "delete_todolist";
  payload: {
    todolistId: number;
  };
};

type AddTaskAT = {
  type: "add_task";
  payload: {
    todolistId: number;
    title: string;
  };
};

type RemoveTaskAT = {
  type: "remove_task";
  payload: {
    todolistId: number;
    taskId: number;
  };
};

type ChangeTaskStatusAT = {
  type: "change_task_status";
  payload: {
    todolistId: number;
    taskId: number;
    isDone: boolean;
  };
};

type Action = AddTodolistAT | AddTaskAT | RemoveTaskAT | ChangeTaskStatusAT;

export const todolistReducer = (
  state: TodolistType[],
  action: Action,
): TodolistType[] => {
  switch (action.type) {
    case "add_task":
      return state.map((list) =>
        list.id === action.payload.todolistId
          ? {
              ...list,
              tasks: [
                {
                  id: Date.now(),
                  title: action.payload.title,
                  isDone: false,
                },
                ...list.tasks,
              ],
            }
          : list,
      );

    case "remove_task":
      return state.map((list) =>
        list.id === action.payload.todolistId
          ? {
              ...list,
              tasks: list.tasks.filter(
                (task) => task.id !== action.payload.taskId,
              ),
            }
          : list,
      );

    case "add_todolist":
      return [
        {
          id: Date.now(),
          title: action.payload.title,
          tasks: [],
        },
        ...state,
      ];

    case "change_task_status":
      return state.map((list) =>
        list.id === action.payload.todolistId
          ? {
              ...list,
              tasks: list.tasks.map((task) =>
                task.id === action.payload.taskId
                  ? { ...task, isDone: action.payload.isDone }
                  : task,
              ),
            }
          : list,
      );

    default:
      return state;
  }
};
