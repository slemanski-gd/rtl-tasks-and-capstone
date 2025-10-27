import { render, screen } from "@testing-library/react";
import { useAuth } from "../../hooks/useAuth";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import ResponsiveAppBar from "../../components/AppBar";
import userEvent from "@testing-library/user-event";

jest.mock("../../hooks/useAuth");
describe("ResponsiveAppBar", () => {
  const mockHandlerLoogut = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("redirects to /login when user is not authenticated", () => {
    (useAuth as jest.Mock).mockReturnValue({
      user: null,
      handleLogout: mockHandlerLoogut,
    });

    render(
      <MemoryRouter initialEntries={["/"]}>
        <Routes>
          <Route path="/" element={<ResponsiveAppBar />} />
          <Route path="/login" element={<div>Login Page</div>} />
        </Routes>
      </MemoryRouter>
    );

    expect(screen.getByText("Login Page")).toBeInTheDocument();
  });

  it("renders user name and logout button when authenticated", () => {
    (useAuth as jest.Mock).mockReturnValue({
      user: { name: "Test User" },
      handleLogout: mockHandlerLoogut,
    });

    render(
      <MemoryRouter initialEntries={["/"]}>
        <Routes>
          <Route path="/" element={<ResponsiveAppBar />} />
        </Routes>
      </MemoryRouter>
    );

    expect(screen.getByText("Logout")).toBeInTheDocument();
  });

  it("opens the menu on menu button click", () => {
    (useAuth as jest.Mock).mockReturnValue({
      user: { name: "Test User" },
      handleLogout: mockHandlerLoogut,
    });

    render(
      <MemoryRouter initialEntries={["/"]}>
        <Routes>
          <Route path="/" element={<ResponsiveAppBar />} />
        </Routes>
      </MemoryRouter>
    );

    const menuButton = screen.getByLabelText("Open settings");

    expect(screen.getByText("Logout")).not.toBeVisible();

    userEvent.click(menuButton);

    expect(screen.getByText("Logout")).toBeVisible();
  });

  it("logout button calls handleLogout on click", () => {
    (useAuth as jest.Mock).mockReturnValue({
      user: { name: "Test User" },
      handleLogout: mockHandlerLoogut,
    });

    render(
      <MemoryRouter initialEntries={["/"]}>
        <Routes>
          <Route path="/" element={<ResponsiveAppBar />} />
        </Routes>
      </MemoryRouter>
    );

    const logoutButton = screen.getByText("Logout");
    logoutButton.click();

    expect(mockHandlerLoogut).toHaveBeenCalled();
  });
});
