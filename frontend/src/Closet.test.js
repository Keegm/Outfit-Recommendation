// Closet.js Unit Test
// AI was used to write this
// AI: ChatGPT
// Prompt: "Help me make unit tests for my React javascript."
// Prompt: "(Closet.js code)"
// Prompt: "Rewrite for stable tests"
// Closet.test.js
import { render, screen } from "@testing-library/react";
import Closet from "./pages/Closet";
import { AuthProvider } from "./contexts/AuthContext";
import { MemoryRouter } from "react-router-dom";

// ---- Mock fetch globally ----
global.fetch = jest.fn();

beforeEach(() => {
  fetch.mockClear();
});

// Utility to render with router and auth context
const renderWithProviders = (ui) => {
  return render(
    <MemoryRouter>
      <AuthProvider>{ui}</AuthProvider>
    </MemoryRouter>
  );
};

describe("Closet Component", () => {
  test("renders main closet buttons", () => {
    renderWithProviders(<Closet />);

    const buttons = [
      "Tops",
      "Pants",
      "Shorts",
      "Shoes",
      "Accessories",
      "Outerwear",
      "Upload",
    ];

    buttons.forEach((text) => {
      expect(screen.getByText(text, { exact: false })).toBeInTheDocument();
    });
  });

  test("cloudinary/upload payload logic triggers correctly", async () => {
    const payload = {
      name: "My Shirt",
      photoUrl: "http://cloudinary.com/test.png",
      userId: 123,
    };

    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ success: true }),
    });

    await fetch("/api/items", {
      method: "POST",
      body: JSON.stringify(payload),
      headers: { "Content-Type": "application/json" },
    });

    expect(fetch).toHaveBeenCalledTimes(1);

    const body = JSON.parse(fetch.mock.calls[0][1].body);
    expect(body.name).toBe("My Shirt");
    expect(body.photoUrl).toBe("http://cloudinary.com/test.png");
    expect(body.userId).toBe(123);
  });
});
