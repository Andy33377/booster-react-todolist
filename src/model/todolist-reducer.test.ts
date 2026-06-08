import type { TodolistType } from "../App";
import { todolistReducer } from "./todolist-reducer";
import { expect, test } from "vitest";

test("should add new todolist", () => {
  const startState: TodolistType[] = [
    {
      id: 1,
      title: "What to learn",
      tasks: [],
    },
  ];

  const action = {
    type: "add_todolist",
    payload: {
      title: "New todolist",
    },
  } as const;

  const endState = todolistReducer(startState, action);

  expect(endState.length).toBe(2);
  expect(endState[0].title).toBe("New todolist");
  expect(endState[0].tasks).toEqual([]);
});
