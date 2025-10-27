import { render } from "@testing-library/react";
import Home from "../../views/Home";
import { Provider } from "react-redux";
import { MemoryRouter } from "react-router-dom";

describe("Home View", () => {
  it("renders welcome message", () => {
    const mockedStore = {
      getState: () => ({}),
      subscribe: () => 0,
      dispatch: () => ({}),
    };

    render(
      <Provider store={mockedStore as any}>
        <MemoryRouter>
          <Home />
        </MemoryRouter>
      </Provider>
    );

    expect(document.body.textContent).toContain("Welcome to Your Task Manager");
    expect(document.body.textContent).toContain("View Projects");
  });
});
