import { fireEvent, render, screen } from "@testing-library/react";
import { TodoList } from "./task1";

test("renders todo list and adds a new todo", () => {
  render(<TodoList />);

  fireEvent.change(screen.getByPlaceholderText("Add new todo"), {
    target: { value: "New Todo Item" },
  });
  fireEvent.click(screen.getByText("Add Todo"));

  expect(screen.getByText("Todo List")).toBeInTheDocument();
  expect(screen.getAllByTestId("todo-item").length).toBe(3);
});

test("handles empty input correctly", () => {
  render(<TodoList />);

  fireEvent.change(screen.getByPlaceholderText("Add new todo"), {
    target: { value: "   " },
  });
  fireEvent.click(screen.getByText("Add Todo"));

  expect(screen.getAllByTestId("todo-item").length).toBe(2);
});

test("verifies findBy for asynchronous behavior", async () => {
  render(<TodoList />);

  fireEvent.change(screen.getByPlaceholderText("Add new todo"), {
    target: { value: "Async Todo Item" },
  });
  fireEvent.click(screen.getByText("Add Todo"));

  const newTodo = await screen.findByText("Async Todo Item");
  expect(newTodo).toBeInTheDocument();
});
