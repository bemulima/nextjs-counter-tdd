import { fireEvent, screen } from "@testing-library/dom";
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

  test("it shoul increase the count when clicked add button once", () => {
    render(<Counter initial={0} />);
    const button = screen.getByText("Add");
    fireEvent.click(button);
    const count = screen.getByText("1");
    expect(count).toBeVisible();
  });

  test("it shoul decrease the count when clicked remove button once 3", () => {
    render(<Counter initial={3} />);
    const button = screen.getByText("Remove");
    fireEvent.click(button);
    const count = screen.getByText("2");
    expect(count).toBeVisible();
  });

  test("it shoul clear the count when clicked clear button once", () => {
    render(<Counter initial={5} />);
    const button = screen.getByText("Clear");
    fireEvent.click(button);
    const count = screen.getByText("0");
    expect(count).toBeVisible();
  });

  test("it shoul increase the count when clicked add button twice", () => {
    render(<Counter initial={5} />);
    const button = screen.getByText("Add");
    fireEvent.click(button);
    fireEvent.click(button);
    const count = screen.getByText("7");
    expect(count).toBeVisible();
  });
  test("it should not allow negative count when clicked remove button", () => {
    render(<Counter initial={0} />);
    const button = screen.getByText("Remove");
    fireEvent.click(button);
    const count = screen.getByText("0");
    expect(count).toBeVisible();
  });
  test("it should not allow negative count when clickeed clear button", () => {
    render(<Counter initial={5} />);
    const button = screen.getByText("Clear");
    fireEvent.click(button);
    const count = screen.getByText("0");
    expect(count).toBeVisible();
  });
});
