import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { StarRating } from "@/components/ui/StarRating";

describe("StarRating", () => {
  it("renders five star icons", () => {
    const { container } = render(<StarRating rating={4} />);
    expect(container.querySelectorAll("svg")).toHaveLength(5);
  });

  it("exposes an accessible label for a whole rating", () => {
    render(<StarRating rating={4} />);
    expect(screen.getByRole("img")).toHaveAccessibleName("4 out of 5 stars");
  });

  it("renders a half star using a gradient for 4.5", () => {
    const { container } = render(<StarRating rating={4.5} />);
    expect(screen.getByRole("img")).toHaveAccessibleName(
      "4.5 out of 5 stars"
    );
    expect(container.querySelectorAll("svg")).toHaveLength(5);
    expect(container.querySelectorAll("linearGradient")).toHaveLength(1);
  });

  it("renders no half stars for a zero rating", () => {
    const { container } = render(<StarRating rating={0} />);
    expect(screen.getByRole("img")).toHaveAccessibleName("0 out of 5 stars");
    expect(container.querySelectorAll("linearGradient")).toHaveLength(0);
    for (const path of container.querySelectorAll("path")) {
      expect(path.getAttribute("fill")).toBe("var(--star-empty, #E2DACD)");
    }
  });

  it("rounds ratings to the nearest half star", () => {
    const { rerender } = render(<StarRating rating={4.24} />);
    expect(screen.getByRole("img")).toHaveAccessibleName("4 out of 5 stars");

    rerender(<StarRating rating={4.25} />);
    expect(screen.getByRole("img")).toHaveAccessibleName(
      "4.5 out of 5 stars"
    );
  });

  it("clamps out-of-range ratings", () => {
    const { rerender } = render(<StarRating rating={9} />);
    expect(screen.getByRole("img")).toHaveAccessibleName("5 out of 5 stars");

    rerender(<StarRating rating={-1} />);
    expect(screen.getByRole("img")).toHaveAccessibleName("0 out of 5 stars");
  });
});
