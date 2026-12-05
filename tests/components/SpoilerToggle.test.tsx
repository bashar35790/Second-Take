import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { SpoilerToggle } from "@/components/film/SpoilerToggle";

const SPOILER_TEXT = "The lighthouse keeper is the ghost.";

describe("SpoilerToggle", () => {
  it("starts collapsed and hides the spoiler content", () => {
    const { container } = render(
      <SpoilerToggle spoilerContent={SPOILER_TEXT} />
    );

    const button = screen.getByRole("button", { name: "Show spoilers" });
    expect(button).toHaveAttribute("aria-expanded", "false");

    const panel = container.querySelector<HTMLElement>('[role="region"]');
    expect(panel).not.toBeNull();
    expect(panel).toHaveAttribute("hidden");
    expect(button).toHaveAttribute("aria-controls", panel?.id ?? "");
    expect(screen.queryByText(SPOILER_TEXT)).not.toBeInTheDocument();
  });

  it("reveals the spoiler content and updates the toggle state on click", () => {
    render(<SpoilerToggle spoilerContent={SPOILER_TEXT} />);

    fireEvent.click(screen.getByRole("button", { name: "Show spoilers" }));

    expect(
      screen.getByRole("button", { name: "Hide spoilers" })
    ).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText(SPOILER_TEXT)).toBeVisible();
  });

  it("hides the spoiler content again on a second click", () => {
    render(<SpoilerToggle spoilerContent={SPOILER_TEXT} />);

    fireEvent.click(screen.getByRole("button", { name: "Show spoilers" }));
    fireEvent.click(screen.getByRole("button", { name: "Hide spoilers" }));

    expect(
      screen.getByRole("button", { name: "Show spoilers" })
    ).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByText(SPOILER_TEXT)).not.toBeInTheDocument();
  });

  it("renders nothing when the spoiler content is empty", () => {
    const { container } = render(<SpoilerToggle spoilerContent="   " />);
    expect(container).toBeEmptyDOMElement();
  });
});
