// __tests__/views/Projects.test.tsx
import { render, screen } from "@testing-library/react";
import Projects from "../../views/Projects";
import axios from "axios";
import { MemoryRouter } from "react-router-dom";

jest.mock("axios");

describe("Projects View", () => {
  const mockedAxios = axios as jest.Mocked<typeof axios>;

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("renders projects after fetching from API", async () => {
    mockedAxios.get.mockResolvedValueOnce({
      data: [
        { id: 1, name: "Project 1" },
        { id: 2, name: "Project 2" },
      ],
    });
    render(
      <MemoryRouter>
        <Projects />
      </MemoryRouter>
    );

    const project1 = await screen.findByText("Project 1");
    const project2 = await screen.findByText("Project 2");
    expect(project1).toBeInTheDocument();
    expect(project2).toBeInTheDocument();
  });

  it("handles API errors gracefully", async () => {
    mockedAxios.get.mockRejectedValueOnce(new Error("API Error"));
    render(
      <MemoryRouter>
        <Projects />
      </MemoryRouter>
    );
    const projectList = await screen.findByTestId("project-list");
    expect(projectList).toBeEmptyDOMElement();
  });
});
