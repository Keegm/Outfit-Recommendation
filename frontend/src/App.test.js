// App.js Unit Test
// AI was used to write this
// AI: ChatGPT
// Prompt: "Help me make unit tests for my React javascript."
// Prompt: "(App.js code)"
// App.test.js
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import App from "./App";

// Mock useAuth so user is logged out
jest.mock("./contexts/AuthContext", () => ({
  useAuth: () => ({
    isAuthenticated: false,
    user: null
  })
}));

// Mock LandingPage to make test predictable
jest.mock("./pages/LandingPage", () => () => (
  <div>Welcome to the app!</div>
));

// Minimal mocks — DO NOT mock BrowserRouter
jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  useLocation: () => ({ pathname: "/" })
}));

describe("App component", () => {
  test("renders the LandingPage for non-authenticated users", () => {
    render(
      <MemoryRouter initialEntries={["/"]}>
        <App />
      </MemoryRouter>
    );

    expect(screen.getByText(/welcome to the app/i)).toBeInTheDocument();
  });
});