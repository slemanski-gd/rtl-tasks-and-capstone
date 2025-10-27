import { fireEvent, render, screen } from "@testing-library/react";
import Counter from "./task2_1";

test("increments counter on button click", () => {
  render(<Counter />);
  const button = screen.getByText("Increment");
  fireEvent.click(button);
  expect(screen.getByText("Count: 1")).toBeInTheDocument();
});
