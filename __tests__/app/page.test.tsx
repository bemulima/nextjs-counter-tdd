import { render, screen } from "@testing-library/react";
import Page from "@/app/page";

describe("Home", () => {
  test("renders a heading", () => {
    render(<Page />);

    const heading = screen.getByRole("heading", { level: 1 });
    expect(heading).toBeInTheDocument();
  });

  test('render heading text "Counter"', () => {
    render(<Page />);

    const text = screen.getByText("Counter");
    expect(text).toBeInTheDocument();
  });
});
