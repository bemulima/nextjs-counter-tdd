import { screen } from "@testing-library/dom";
import { render } from "@testing-library/react";
import Counter from "./Counter";

describe("Counter", () => {
  test("renders ttree buttons", () => {
    render(<Counter />);
    const buttons = screen.getAllByRole("button");
    expect(buttons).toHaveLength(3);
  });

  test("render add button", () => {
    render(<Counter />);
    const button = screen.getByText("Add");
    expect(button).toBeInTheDocument();
  });

  test("render remove button", () => {
    render(<Counter />);
    const button = screen.getByText("Remove");
    expect(button).toBeInTheDocument();
  });

  test("render clear button", () => {
    render(<Counter />);
    const button = screen.getByText("Clear");
    expect(button).toBeInTheDocument();
  });

  test("render 0 by default", () => {
    render(<Counter />);
    const zero = screen.getByText("0");

    expect(zero).toBeVisible();
  });
});
