import { render } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Dashboard from "./Dashboard";

describe("Dashboard", () => {
  it("renders without crashing", () => {
    const { container } = render(<Dashboard />);
    expect(container).toBeTruthy();
  });
});