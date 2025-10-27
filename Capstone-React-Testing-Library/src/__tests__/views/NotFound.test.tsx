import { render, screen } from "@testing-library/react";
import NotFound from "../../views/NotFound";
import { MemoryRouter } from "react-router-dom";
import userEvent from "@testing-library/user-event";

const mockNavigate = jest.fn();
jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  useNavigate: () => mockNavigate,
}));

describe("NotFound View", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  const renderNotFound = () =>
    render(
      <MemoryRouter>
        <NotFound />
      </MemoryRouter>
    );

  it("renders 404 text and message", () => {
    renderNotFound();

    expect(screen.getByText(/404 - Page Not Found/i)).toBeInTheDocument();
    expect(
      screen.getByText(/the page you are looking for does not exist/i)
    ).toBeInTheDocument();
  });

  it("renders Go to Home button", () => {
    renderNotFound();

    const button = screen.getByRole("button", { name: /go to home/i });
    expect(button).toBeInTheDocument();
  });

  it("navigates to home when button is clicked", async () => {
    renderNotFound();

    const button = screen.getByRole("button", { name: /go to home/i });
    await userEvent.click(button);

    expect(mockNavigate).toHaveBeenCalledWith("/");
  });
});
