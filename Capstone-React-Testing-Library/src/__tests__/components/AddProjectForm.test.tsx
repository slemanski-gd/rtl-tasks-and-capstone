import axios from "axios";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import AddProjectForm from "../../components/AddProjectForm";

jest.mock("axios");
const mockedAxios = axios as jest.Mocked<typeof axios>;

describe("AddProjectForm", () => {
  const mockOnProjectAdded = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("submits the form and calls onProjectAdded on successful project addition", async () => {
    const fakeProject = {
      name: "Test Project",
      description: "This is a test project",
    };
    mockedAxios.post.mockResolvedValueOnce({ data: fakeProject });

    render(<AddProjectForm onProjectAdded={mockOnProjectAdded} />);

    fireEvent.change(screen.getByTestId("project-name-input"), {
      target: { value: "Test Project" },
    });
    fireEvent.change(screen.getByTestId("project-description-input"), {
      target: { value: "This is a test project" },
    });

    fireEvent.click(screen.getByRole("button", { name: /Add Project/i }));

    expect(mockedAxios.post).toHaveBeenCalledWith(
      "http://localhost:3001/projects",
      expect.objectContaining({
        name: "Test Project",
        description: "This is a test project",
      })
    );

    await waitFor(() => {
      expect(mockOnProjectAdded).toHaveBeenCalledWith(fakeProject);
    });
  });
  it("submits the form and handles API errors gracefully", async () => {
    mockedAxios.post.mockRejectedValueOnce(new Error("API Error"));
    render(<AddProjectForm onProjectAdded={mockOnProjectAdded} />);

    fireEvent.change(screen.getByTestId("project-name-input"), {
      target: { value: "Test Project" },
    });
    fireEvent.change(screen.getByTestId("project-description-input"), {
      target: { value: "This is a test project" },
    });
    fireEvent.click(screen.getByRole("button", { name: /Add Project/i }));

    expect(mockedAxios.post).toHaveBeenCalledWith(
      "http://localhost:3001/projects",
      expect.objectContaining({
        name: "Test Project",
        description: "This is a test project",
      })
    );
    await waitFor(() => {
      expect(mockOnProjectAdded).not.toHaveBeenCalled();
    });
  });
});
