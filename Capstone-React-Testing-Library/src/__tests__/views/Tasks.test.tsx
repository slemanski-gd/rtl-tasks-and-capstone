import { MemoryRouter, Route, Routes } from "react-router-dom";
import Tasks from "../../views/Tasks";
import { render, screen, waitFor } from "@testing-library/react";
import axios from "axios";
import userEvent from "@testing-library/user-event";
import { Priority } from "../../types/Priority";

jest.mock("axios");
const mockedAxios = axios as jest.Mocked<typeof axios>;

jest.mock("../../components/AddTaskForm", () => ({
  __esModule: true,
  default: () => <div>AddTaskForm Mock</div>,
}));

describe("Tasks View", () => {
  const mockProject = {
    id: 1,
    name: "Test Project",
  };

  const mockTasks = [
    {
      id: 1,
      projectId: 1,
      title: "Task One",
      description: "First task description",
      dueDate: "2024-06-01",
      completed: false,
    },
    {
      id: 2,
      projectId: 1,
      title: "Task Two",
      description: "Second task description",
      dueDate: "2024-07-01",
      completed: true,
    },
  ];

  const unsortedTasks = [
    {
      id: 1,
      projectId: 1,
      title: "bb task",
      description: "First task description",
      dueDate: "2024-07-01",
      completed: false,
    },
    {
      id: 2,
      projectId: 1,
      title: "aa task",
      description: "Se2cond task description",
      dueDate: "2024-08-01",
      completed: true,
    },
    {
      id: 3,
      projectId: 1,
      title: "cc task",
      description: "Third task description",
      dueDate: "2024-06-01",
      completed: false,
    },
  ];

  const tasksWithPriorities = [
    {
      id: 1,
      projectId: 1,
      title: "Medium Priority Task",
      description: "This is a medium priority task",
      dueDate: "2024-06-15",
      completed: false,
      priority: Priority.MEDIUM,
    },
    {
      id: 2,
      projectId: 1,
      title: "High Priority Task",
      description: "This is a high priority task",
      dueDate: "2024-06-10",
      completed: false,
      priority: Priority.HIGH,
    },

    {
      id: 3,
      projectId: 1,
      title: "Low Priority Task",
      description: "This is a low priority task",
      dueDate: "2024-06-20",
      completed: false,
      priority: Priority.LOW,
    },
  ];

  beforeEach(() => {
    jest.clearAllMocks();
  });

  const renderTasks = () => {
    render(
      <MemoryRouter initialEntries={["/projects/1/tasks"]}>
        <Routes>
          <Route path="/projects/:id/tasks" element={<Tasks />} />
        </Routes>
      </MemoryRouter>
    );
  };

  it("renders project and tasks correctly", async () => {
    mockedAxios.get.mockImplementation((url) => {
      if (url === "http://localhost:3001/projects/1") {
        return Promise.resolve({ data: mockProject });
      }
      if (url === "http://localhost:3001/tasks?projectId=1") {
        return Promise.resolve({ data: mockTasks });
      }
      return Promise.reject(new Error("not found"));
    });
    renderTasks();

    await waitFor(() => {
      expect(
        screen.getByText(/Tasks for Project: Test Project/i)
      ).toBeInTheDocument();
    });
    await waitFor(() => {
      expect(screen.getByText(/Task One/i)).toBeInTheDocument();
    });
    await waitFor(() => {
      expect(screen.getByText(/Task Two/i)).toBeInTheDocument();
    });
  });

  it("handles API errors gracefully", async () => {
    mockedAxios.get.mockRejectedValue(new Error("API Error"));

    renderTasks();

    await waitFor(() => {
      expect(screen.getByTestId("task-list")).toBeEmptyDOMElement();
    });
  });

  it("task completion toggles correctly", async () => {
    mockedAxios.get.mockImplementation((url) => {
      if (url === "http://localhost:3001/projects/1") {
        return Promise.resolve({ data: mockProject });
      }
      if (url === "http://localhost:3001/tasks?projectId=1") {
        return Promise.resolve({ data: mockTasks });
      }
      return Promise.reject(new Error("not found"));
    });
    renderTasks();

    const taskButton1 = await screen.findByTestId("complete-button-1");

    const status1 = screen.getByTestId("completed-status-1");

    userEvent.click(taskButton1);

    await waitFor(() => {
      expect(status1).toHaveTextContent("Status: Completed");
    });

    userEvent.click(screen.getByTestId("complete-button-1"));

    await waitFor(() => {
      expect(status1).toHaveTextContent("Status: Pending");
    });
  });

  it("deletes a task correctly", async () => {
    mockedAxios.get.mockImplementation((url) => {
      if (url === "http://localhost:3001/projects/1") {
        return Promise.resolve({ data: mockProject });
      }
      if (url === "http://localhost:3001/tasks?projectId=1") {
        return Promise.resolve({ data: mockTasks });
      }
      return Promise.reject(new Error("not found"));
    });
    mockedAxios.delete.mockResolvedValue({});
    renderTasks();

    const deleteButton1 = await screen.findByTestId("delete-button-1");
    expect(screen.getByText(/Task One/i)).toBeInTheDocument();

    userEvent.click(deleteButton1);

    await waitFor(() => {
      expect(screen.queryByText(/Task One/i)).not.toBeInTheDocument();
    });
  });

  it("filters tasks correctly based on state", async () => {
    mockedAxios.get.mockImplementation((url) => {
      if (url === "http://localhost:3001/projects/1") {
        return Promise.resolve({ data: mockProject });
      }
      if (url === "http://localhost:3001/tasks?projectId=1") {
        return Promise.resolve({ data: mockTasks });
      }
      return Promise.reject(new Error("not found"));
    });
    renderTasks();
    const filterSelect = screen.getByTestId("filter-select");

    await waitFor(() => {
      expect(screen.getByText(/Task One/i)).toBeInTheDocument();
    });
    expect(screen.getByText(/Task Two/i)).toBeInTheDocument();

    userEvent.selectOptions(filterSelect, "completed");
    await waitFor(() => {
      expect(screen.queryByText(/Task One/i)).not.toBeInTheDocument();
    });
    expect(screen.getByText(/Task Two/i)).toBeInTheDocument();

    userEvent.selectOptions(filterSelect, "pending");
    await waitFor(() => {
      expect(screen.getByText(/Task One/i)).toBeInTheDocument();
    });
    expect(screen.queryByText(/Task Two/i)).not.toBeInTheDocument();
  });

  it("sorts tasks by name correctly", async () => {
    mockedAxios.get.mockImplementation((url) => {
      if (url === "http://localhost:3001/projects/1") {
        return Promise.resolve({ data: mockProject });
      }
      if (url === "http://localhost:3001/tasks?projectId=1") {
        return Promise.resolve({ data: unsortedTasks });
      }
      return Promise.reject(new Error("not found"));
    });
    renderTasks();

    const taskItems = await screen.findAllByRole("listitem");

    expect(taskItems[0]).toHaveTextContent("aa task");
    expect(taskItems[1]).toHaveTextContent("bb task");
    expect(taskItems[2]).toHaveTextContent("cc task");
  });

  it("sorts tasks by due date correctly", async () => {
    mockedAxios.get.mockImplementation((url) => {
      if (url === "http://localhost:3001/projects/1") {
        return Promise.resolve({ data: mockProject });
      }
      if (url === "http://localhost:3001/tasks?projectId=1") {
        return Promise.resolve({ data: unsortedTasks });
      }
      return Promise.reject(new Error("not found"));
    });
    renderTasks();

    const sortSelect = screen.getByTestId("sort-select");
    await userEvent.selectOptions(sortSelect, "dueDate");

    const taskItems = await screen.findAllByRole("listitem");

    expect(taskItems[0]).toHaveTextContent("cc task");
    expect(taskItems[1]).toHaveTextContent("bb task");
    expect(taskItems[2]).toHaveTextContent("aa task");
  });

  // TDD for Task Prioritization
  it("displays tasks sorted by priority", async () => {
    mockedAxios.get.mockImplementation((url) => {
      if (url === "http://localhost:3001/projects/1") {
        return Promise.resolve({ data: mockProject });
      }
      if (url === "http://localhost:3001/tasks?projectId=1") {
        return Promise.resolve({ data: tasksWithPriorities });
      }
      return Promise.reject(new Error("not found"));
    });
    renderTasks();

    const sortSelect = screen.getByTestId("sort-select");
    await userEvent.selectOptions(sortSelect, "priority");

    const taskItems = await screen.findAllByRole("listitem");

    expect(taskItems[0]).toHaveTextContent("High Priority Task");
    expect(taskItems[1]).toHaveTextContent("Medium Priority Task");
    expect(taskItems[2]).toHaveTextContent("Low Priority Task");
  });

  // TDD for Due Date Reminder
  it("highlights tasks nearing due date", async () => {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    const dayAfterTomorrow = new Date(today);
    dayAfterTomorrow.setDate(dayAfterTomorrow.getDate() + 2);

    const tasksWithDueDates = [
      {
        id: 1,
        projectId: 1,
        title: "Task Due Tomorrow",
        description: "This task is due tomorrow",
        dueDate: tomorrow.toISOString().split("T")[0],
        completed: false,
      },
      {
        id: 2,
        projectId: 1,
        title: "Task Due Later",
        description: "This task is due later",
        dueDate: dayAfterTomorrow.toISOString().split("T")[0],
        completed: false,
      },
    ];

    mockedAxios.get.mockImplementation((url) => {
      if (url === "http://localhost:3001/projects/1") {
        return Promise.resolve({ data: mockProject });
      }
      if (url === "http://localhost:3001/tasks?projectId=1") {
        return Promise.resolve({ data: tasksWithDueDates });
      }
      return Promise.reject(new Error("not found"));
    });
    renderTasks();

    const task1Label = await screen.findByTestId("due-date-label-1");
    const task2Label = await screen.findByTestId("due-date-label-2");

    expect(task1Label).toHaveTextContent("Due soon");
    expect(task2Label).toHaveTextContent("Due later");
  });

  // TDD for Task Progress Bar
  it("displays correct task completion progress", async () => {
    mockedAxios.get.mockImplementation((url) => {
      if (url === "http://localhost:3001/projects/1") {
        return Promise.resolve({ data: mockProject });
      }
      if (url === "http://localhost:3001/tasks?projectId=1") {
        return Promise.resolve({ data: mockTasks });
      }
      return Promise.reject(new Error("not found"));
    });
    renderTasks();

    const progressBar = await screen.findByTestId("task-progress-bar");
    const taskButton1 = await screen.findByTestId("complete-button-1");
    const taskButton2 = await screen.findByTestId("complete-button-2");

    expect(progressBar).toHaveTextContent("50% Completed");

    userEvent.click(taskButton1);
    await waitFor(() =>
      expect(progressBar).toHaveTextContent("100% Completed")
    );

    userEvent.click(taskButton1);
    userEvent.click(taskButton2);
    await waitFor(() => expect(progressBar).toHaveTextContent("0% Completed"));
  });
});
