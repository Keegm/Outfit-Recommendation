// Recommendation.js Unit Test
// AI was used to write this
// AI: ChatGPT
// Prompt: "(Recommendation.js code)"
// Prompt: "Test for Recommendation?"

// Recommendation.test.js
// AI: ChatGPT
// Prompt: “Write full working unit tests for Recommendation.js”
// src/Recommendation.test.js
import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import Recommendation from "./pages/Recommendation";
import { MemoryRouter } from "react-router-dom";
import { AuthContext } from "./contexts/AuthContext"; // make sure this is the correct path

// Mock user
const mockUser = { id: 1, name: "Test User" };

// Utility to render component with AuthContext and Router
function renderWithAuth(ui, { user = mockUser } = {}) {
  return render(
    <AuthContext.Provider value={{ user, isAuthenticated: !!user }}>
      <MemoryRouter>{ui}</MemoryRouter>
    </AuthContext.Provider>
  );
}

describe("Recommendation Page", () => {
  beforeEach(() => {
    jest.resetAllMocks();
  });

  test("renders the recommendation title", async () => {
    global.fetch = jest.fn(() =>
      Promise.resolve({
        ok: true,
        json: () =>
          Promise.resolve({
            season: "Summer",
            occasion: "Casual",
            rationale: "Light clothes for summer",
            items: [{ id: 1, name: "T-shirt", type: "Top", color: "Red", season: "Summer", style: "Casual", photoUrl: "" }],
          }),
      })
    );

    renderWithAuth(<Recommendation />);

    await waitFor(() => {
      expect(screen.getByText(/Outfit Recommendation/i)).toBeInTheDocument();
      expect(screen.getByText(/T-shirt/i)).toBeInTheDocument();
    });
  });

  test("clicking Refresh calls fetch and displays clothes", async () => {
    global.fetch = jest.fn(() =>
      Promise.resolve({
        ok: true,
        json: () =>
          Promise.resolve({
            season: "Summer",
            occasion: "Casual",
            rationale: "Light clothes for summer",
            items: [{ id: 1, name: "T-shirt", type: "Top", color: "Red", season: "Summer", style: "Casual", photoUrl: "" }],
          }),
      })
    );

    renderWithAuth(<Recommendation />);

    jest.clearAllMocks();

    const refreshButton = screen.getByText(/Refresh Recommendation/i);
    fireEvent.click(refreshButton);

    await waitFor(() => {
      expect(screen.getByText(/T-shirt/i)).toBeInTheDocument();
      expect(global.fetch).toHaveBeenCalledTimes(1);
    });
  });

  test("handles fetch failure gracefully", async () => {
    global.fetch = jest.fn(() =>
      Promise.resolve({
        ok: false,
        status: 500,
      })
    );

    renderWithAuth(<Recommendation />);

    await waitFor(() => {
      expect(screen.getByText(/Failed to fetch recommendation/i)).toBeInTheDocument();
    });

    const refreshButton = screen.getByText(/Refresh Recommendation/i);
    fireEvent.click(refreshButton);

    await waitFor(() => {
      expect(screen.getByText(/Failed to fetch recommendation/i)).toBeInTheDocument();
    });
  });

  test("renders message if no user is logged in", () => {
    renderWithAuth(<Recommendation />, { user: null });

    // Match the "sign in" link inside text
    expect(screen.getByRole("link", { name: /sign in/i })).toBeInTheDocument();

    // Optional: check parent text
    expect(
      screen.getByText((content, element) =>
        element.tagName.toLowerCase() === "h5" &&
        content.includes("Please") &&
        content.includes("to see outfit recommendations")
      )
    ).toBeInTheDocument();

  });
});
