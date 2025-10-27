import MessageForm from "./task2_2";
import { fireEvent, render, screen } from "@testing-library/react";

test("updates message on input change", () => {
  render(<MessageForm />);
  const input = screen.getByPlaceholderText("Type your message");

  fireEvent.change(input, { target: { value: "Hello, World!" } });

  expect(screen.getByText("Message: Hello, World!")).toBeInTheDocument();
});
