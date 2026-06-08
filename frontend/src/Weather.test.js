// Weather.js Unit Test
// AI was used to write this
// AI: ChatGPT
// Prompt: "Test this now please."
// Prompt: "(Weather.js code)"
// Weather.test.js
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import Weather from "./pages/Weather";
import { MemoryRouter } from "react-router-dom";

// Mock ENV KEY
process.env.REACT_APP_WEATHER_KEY = "test-key";

// Mock fetch
global.fetch = jest.fn();

beforeEach(() => {
  fetch.mockClear();
});

describe("Weather Component", () => {
  test("renders city input and search button", () => {
    render(
      <MemoryRouter>
        <Weather />
      </MemoryRouter>
    );

    expect(screen.getByPlaceholderText("Search city...")).toBeInTheDocument();
    expect(screen.getByText("Search")).toBeInTheDocument();
  });

  test("does NOT fetch when input is empty", () => {
    render(
      <MemoryRouter>
        <Weather />
      </MemoryRouter>
    );

    fireEvent.click(screen.getByText("Search"));
    expect(fetch).not.toHaveBeenCalled();
  });

  test("renders weather on successful fetch", async () => {
    const mockData = {
      name: "Chicago",
      main: { temp: 50, feels_like: 45, humidity: 70 },
      weather: [{ main: "Cloudy", description: "overcast clouds" }]
    };

    fetch.mockResolvedValue({
      ok: true,
      json: async () => mockData
    });

    render(
      <MemoryRouter>
        <Weather />
      </MemoryRouter>
    );

    fireEvent.change(screen.getByPlaceholderText("Search city..."), {
      target: { value: "Chicago" }
    });

    fireEvent.click(screen.getByText("Search"));

    await waitFor(() =>
      expect(screen.getByText("Chicago")).toBeInTheDocument()
    );

    expect(screen.getByText("Temperature: 50°F")).toBeInTheDocument();
    expect(screen.getByText("Feels Like: 45°F")).toBeInTheDocument();
    expect(screen.getByText("Humidity: 70%")).toBeInTheDocument();
    expect(screen.getByText(/Condition:/i)).toBeInTheDocument();
  });

  test("shows error when city is not found", async () => {
    fetch.mockResolvedValue({ ok: false });

    render(
      <MemoryRouter>
        <Weather />
      </MemoryRouter>
    );

    fireEvent.change(screen.getByPlaceholderText("Search city..."), {
      target: { value: "InvalidCity" }
    });

    fireEvent.click(screen.getByText("Search"));

    await waitFor(() =>
      expect(screen.getByText("City not found.")).toBeInTheDocument()
    );
  });

  test("shows error when fetch throws exception", async () => {
    fetch.mockRejectedValue(new Error("Network error"));

    render(
      <MemoryRouter>
        <Weather />
      </MemoryRouter>
    );

    fireEvent.change(screen.getByPlaceholderText("Search city..."), {
      target: { value: "Chicago" }
    });

    fireEvent.click(screen.getByText("Search"));

    await waitFor(() =>
      expect(screen.getByText("Unable to fetch weather.")).toBeInTheDocument()
    );
  });
});
