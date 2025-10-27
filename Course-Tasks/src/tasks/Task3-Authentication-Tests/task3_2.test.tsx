import { MemoryRouter, Routes, Route } from "react-router-dom";
import ProtectedComponent from "./task3_2";
import { render, screen } from "@testing-library/react";

test("redirects to login if not authenticated", () => {
  render(
    <MemoryRouter initialEntries={["/"]}>
      <Routes>
        <Route path="/" element={<ProtectedComponent />} />
        <Route path="/login" element={<div>Login Page</div>} />
      </Routes>
    </MemoryRouter>
  );
  expect(screen.getByText("Login Page")).toBeInTheDocument();
});

test("renders protected content when authenticated", () => {
  localStorage.setItem("token", "valid-token");
  render(
    <MemoryRouter initialEntries={["/"]}>
      <Routes>
        <Route path="/" element={<ProtectedComponent />} />
        <Route path="/login" element={<div>Login Page</div>} />
      </Routes>
    </MemoryRouter>
  );
  expect(screen.getByText("Protected Content")).toBeInTheDocument();
  localStorage.removeItem("token");
});
