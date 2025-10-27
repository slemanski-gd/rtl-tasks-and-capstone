import { Provider } from "react-redux";
import { MemoryRouter } from "react-router-dom";
import Login from "../../views/Login";
import { render, screen, waitFor } from "@testing-library/react";
import { useAuth } from "../../hooks/useAuth";
import userEvent from "@testing-library/user-event";

const mockStore = {
  getState: () => ({}),
  subscribe: () => 0,
  dispatch: () => ({}),
};

const mockNavigate = jest.fn();
jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  useNavigate: () => mockNavigate,
}));

jest.mock("../../hooks/useAuth");

describe("Login View", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  const renderLogin = () =>
    render(
      <Provider store={mockStore as any}>
        <MemoryRouter>
          <Login />
        </MemoryRouter>
      </Provider>
    );

  it("renders login form correctly", () => {
    (useAuth as jest.Mock).mockReturnValue({
      status: "idle",
      error: null,
      handleLogin: jest.fn(),
    });
    renderLogin();
    expect(screen.getAllByText("Login")[0]).toBeInTheDocument();
  });

  it("calls handleLogin when form is valid", async () => {
    const mockHandleLogin = jest.fn().mockResolvedValue({});
    (useAuth as jest.Mock).mockReturnValue({
      status: "idle",
      error: null,
      handleLogin: mockHandleLogin,
    });

    renderLogin();

    const emailInput = screen.getByLabelText(/Email Address/i);
    const passwordInput = screen.getByLabelText(/Password/i);

    await userEvent.type(emailInput, "test@example.com");
    await userEvent.type(passwordInput, "password123");

    await userEvent.click(screen.getByTestId("login-button"));

    await waitFor(() => {
      expect(mockHandleLogin).toHaveBeenCalledWith(
        "test@example.com",
        "password123"
      );
    });
  });

  it("button disabled when invalid data", async () => {
    const mockHandleLogin = jest.fn().mockResolvedValue({});
    (useAuth as jest.Mock).mockReturnValue({
      status: "idle",
      error: null,
      handleLogin: mockHandleLogin,
    });

    renderLogin();

    const emailInput = screen.getByLabelText(/Email Address/i);
    const passwordInput = screen.getByLabelText(/Password/i);

    await userEvent.type(emailInput, "test");
    await userEvent.type(passwordInput, "");

    await userEvent.click(screen.getByTestId("login-button"));

    expect(screen.getByTestId("login-button")).toBeDisabled();
    await waitFor(() => {
      expect(mockHandleLogin).not.toHaveBeenCalled();
    });
  });

  it("navigate to home on successful login", async () => {
    const mockHandleLogin = jest.fn().mockResolvedValue({});
    (useAuth as jest.Mock).mockReturnValue({
      status: "succeeded",
      error: null,
      handleLogin: mockHandleLogin,
    });

    renderLogin();

    await waitFor(() => {
      expect(mockNavigate).toHaveBeenCalledWith("/");
    });
  });
});
