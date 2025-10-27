import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import AddTaskForm from "../../components/AddTaskForm";
import axios from "axios";

jest.mock("axios");
const mockedAxios = axios as jest.Mocked<typeof axios>;

describe("AddTaskForm", () => {
  const mockOnTaskAdded = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("submits the form and calls onTaskAdded on successful task addition", async () => {
    const fakeTask = {
      id: "1",
      title: "Test Task",
      description: "This is a test task",
      dueDate: "2024-12-31",
      projectId: "defaultProjectId",
      completed: false,
    };
    mockedAxios.post.mockResolvedValueOnce({ data: fakeTask });

    render(<AddTaskForm onTaskAdded={mockOnTaskAdded} />);

    fireEvent.change(screen.getByLabelText(/Task Title/i), {
      target: { value: "Test Task" },
    });
    fireEvent.change(screen.getByLabelText(/Description/i), {
      target: { value: "This is a test task" },
    });
    fireEvent.change(screen.getByLabelText(/Due Date/i), {
      target: { value: "2024-12-31" },
    });

    fireEvent.click(screen.getByRole("button", { name: /Add Task/i }));

    expect(mockedAxios.post).toHaveBeenCalledWith(
      "http://localhost:3001/tasks",
      expect.objectContaining({
        title: "Test Task",
        description: "This is a test task",
        dueDate: "2024-12-31",
        projectId: "defaultProjectId",
        completed: false,
      })
    );

    await waitFor(() => {
      expect(mockOnTaskAdded).toHaveBeenCalled();
    });
  });

  it("handles API errors gracefully", async () => {
    mockedAxios.post.mockRejectedValueOnce(new Error("API Error"));
    render(<AddTaskForm onTaskAdded={mockOnTaskAdded} />);

    fireEvent.change(screen.getByLabelText(/Task Title/i), {
      target: { value: "Test Task" },
    });
    fireEvent.change(screen.getByLabelText(/Description/i), {
      target: { value: "This is a test task" },
    });
    fireEvent.change(screen.getByLabelText(/Due Date/i), {
      target: { value: "2024-12-31" },
    });
    fireEvent.click(screen.getByRole("button", { name: /Add Task/i }));

    await waitFor(() => {
      expect(mockOnTaskAdded).not.toHaveBeenCalled();
    });
  });
});
