import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import SignUp from "../../views/SignUp";
import userEvent from "@testing-library/user-event";

jest.mock("../../hooks/useAuth", () => ({
  useAuth: jest.fn(),
}));

const mockNavigate = jest.fn();
jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  useNavigate: () => mockNavigate,
}));

describe("SignUp View", () => {
  const mockHandleSignUp = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  const renderSignUp = (
    status: string = "idle",
    error: string | null = null
  ) => {
    const useAuthMock = require("../../hooks/useAuth").useAuth;
    useAuthMock.mockReturnValue({
      status,
      error,
      handleSignUp: () => {
        mockHandleSignUp();
        console.log("CALLED!");
      },
    });

    render(
      <MemoryRouter>
        <SignUp />
      </MemoryRouter>
    );
  };

  it("renders all form fields and button", () => {
    renderSignUp();

    expect(screen.getAllByText(/Sign up/i).length).toBeGreaterThan(0);
    expect(screen.getByLabelText(/FullName/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Email/i)).toBeInTheDocument();
    expect(screen.getAllByText(/Password/i).length).toBeGreaterThan(0);
    expect(screen.getByLabelText(/Password Confirmation/i)).toBeInTheDocument();
  });

  it("shows validation errors when form is invalid", async () => {
    renderSignUp();

    const submitButton = screen.getByRole("button", { name: /Sign Up/i });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getAllByText(/required/i).length).toBeGreaterThan(0);
    });
  });

  // it("calls handleSignUp when form is valid", async () => {
  //   const mockHandleSignUp = jest.fn().mockResolvedValue(undefined);

  //   const useAuthMock = require("../../hooks/useAuth").useAuth;
  //   useAuthMock.mockReturnValue({
  //     status: "idle",
  //     error: null,
  //     handleSignUp: async () => {
  //       mockHandleSignUp();
  //       return Promise.resolve();
  //     },
  //   });

  //   render(
  //     <MemoryRouter>
  //       <SignUp />
  //     </MemoryRouter>
  //   );

  //   const fullNameInput = screen.getByLabelText(/FullName/i);
  //   const emailInput = screen.getByLabelText(/Email/i);
  //   const passwordInput = screen.getByLabelText("Password");
  //   const passwordConfirmationInput = screen.getByLabelText(
  //     /Password Confirmation/i
  //   );

  //   await userEvent.type(fullNameInput, "John Doe");
  //   await userEvent.type(emailInput, "johndoe@gmail.com");
  //   await userEvent.type(passwordInput, "password123");
  //   await userEvent.type(passwordConfirmationInput, "password123");

  //   const submitButton = screen.getByTestId("signup-button");
  //   await userEvent.click(submitButton);

  //   await waitFor(() => {
  //     expect(mockHandleSignUp).toHaveBeenCalled();
  //   });
  // });
});
