// Selector.js Unit Test
// AI was used to write this
// AI: ChatGPT
// Prompt: "This please"
// Prompt: "(Selector.js code)"
// Selector.test.js

// Selector.test.js
import { render, screen, fireEvent } from "@testing-library/react";
import Selector from "./pages/Selector";

// Mock react-tooltip to avoid act() warnings
jest.mock("react-tooltip", () => ({
  Tooltip: ({ children }) => <div>{children}</div>,
}));

const setup = () => {
  const props = {
    onChangeName: jest.fn(),
    onChangeType: jest.fn(),
    onChangeColor: jest.fn(),
    onChangeSeason: jest.fn(),
    onChangeWeather: jest.fn(),
    onChangeMaterial: jest.fn(),
    onChangePattern: jest.fn(),
    onChangeStyle: jest.fn(),
  };
  render(<Selector {...props} />);
  return props;
};

describe("Selector Component", () => {
  test("renders text input and all dropdowns", () => {
    setup();

    expect(screen.getByRole("textbox")).toBeInTheDocument();
    expect(screen.getAllByRole("combobox")).toHaveLength(7); // Correct count
  });

  test("calls onChangeName when typing", () => {
    const props = setup();
    fireEvent.change(screen.getByRole("textbox"), { target: { value: "Shirt" }});
    expect(props.onChangeName).toHaveBeenCalled();
  });

  test("tooltip element renders", () => {
    setup();
    expect(screen.getByText(/categorizes the uploaded outfit/i)).toBeInTheDocument();
  });
});
