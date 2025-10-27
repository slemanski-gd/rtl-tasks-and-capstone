import LoginComponent from "./task3_1";
import { render, screen, fireEvent } from "@testing-library/react";

test("handles successful login", () => {
  const mockOnLogin = jest.fn();
  render(<LoginComponent onLogin={mockOnLogin} />);
  const usernameInput = screen.getByPlaceholderText("Username");
  const passwordInput = screen.getByPlaceholderText("Password");
  const loginButton = screen.getByText("Login");

  fireEvent.change(usernameInput, { target: { value: "testuser" } });
  fireEvent.change(passwordInput, { target: { value: "password123" } });
  fireEvent.click(loginButton);

  expect(mockOnLogin).toHaveBeenCalledWith({
    username: "testuser",
    password: "password123",
  });
});
