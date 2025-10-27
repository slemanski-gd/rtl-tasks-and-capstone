import MouseEventTracker from "./task2_3";
import { fireEvent, render, screen } from "@testing-library/react";

test("updates message on single click", () => {
  render(<MouseEventTracker />);
  const button = screen.getByText("Mouse Event Button");

  fireEvent.click(button);

  expect(screen.getByText("Button Clicked!")).toBeInTheDocument();
});

test("updates message on double click", () => {
  render(<MouseEventTracker />);
  const button = screen.getByText("Mouse Event Button");

  fireEvent.doubleClick(button);

  expect(screen.getByText("Button Double Clicked!")).toBeInTheDocument();
});

test("updates message on mouse over", () => {
  render(<MouseEventTracker />);
  const button = screen.getByText("Mouse Event Button");

  fireEvent.mouseOver(button);

  expect(screen.getByText("Mouse Over Button")).toBeInTheDocument();
});

test("updates message on mouse out", () => {
  render(<MouseEventTracker />);
  const button = screen.getByText("Mouse Event Button");

  fireEvent.mouseOut(button);

  expect(screen.getByText("Mouse Left Button")).toBeInTheDocument();
});
