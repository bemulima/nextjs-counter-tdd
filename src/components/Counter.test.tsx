import { screen } from "@testing-library/dom";
import { render } from "@testing-library/react";
import Counter from "./Counter";

describe("Counter", () => {
  test("renders ttree buttons", () => {
    render(<Counter />);
    const buttons = screen.getAllByRole("button");
    expect(buttons).toHaveLength(3);
  });
});
