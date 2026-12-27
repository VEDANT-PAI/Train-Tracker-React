import React from "react";
import { MemoryRouter } from "react-router-dom";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import App from "@/App";

describe("Train Tracker React v2.0", () => {
  it("renders hero headline and benchmark strip on home route", () => {
    render(
      <MemoryRouter initialEntries={["/"]}>
        <App />
      </MemoryRouter>,
    );

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /real-time railway vision/i,
      }),
    ).toBeInTheDocument();
    expect(screen.getAllByText("25.98 FPS").length).toBeGreaterThan(0);
    expect(screen.getByText("YOLO26n")).toBeInTheDocument();
  });

  it("filters bounding boxes by confidence threshold and train-only toggle on /demo", () => {
    render(
      <MemoryRouter initialEntries={["/demo"]}>
        <App />
      </MemoryRouter>,
    );

    // Initially both train (0.91) and traffic light (0.216) are visible at default conf 0.25?
    // At conf 0.25, traffic light (0.216) is filtered out; lowering to 0.15 reveals it!
    expect(screen.getByTestId("bbox-trk-101")).toBeInTheDocument();
    expect(screen.queryByTestId("bbox-sig-204")).not.toBeInTheDocument();

    const slider = screen.getByLabelText(/confidence threshold/i);
    fireEvent.change(slider, { target: { value: "0.15" } });
    expect(screen.getByTestId("bbox-sig-204")).toBeInTheDocument();

    const trainOnlyCheckbox = screen.getByLabelText(/filter to coco/i);
    fireEvent.click(trainOnlyCheckbox);
    expect(screen.queryByTestId("bbox-sig-204")).not.toBeInTheDocument();
  });

  it("switches to Schedule Explorer tab and filters stations", () => {
    render(
      <MemoryRouter initialEntries={["/demo"]}>
        <App />
      </MemoryRouter>,
    );

    fireEvent.click(screen.getByRole("tab", { name: /schedule explorer/i }));
    expect(screen.getByText("DDN JAN SHATABDI EXPRESS")).toBeInTheDocument();

    const filterInput = screen.getByLabelText(/filter stations/i);
    fireEvent.change(filterInput, { target: { value: "Haridwar" } });
    expect(screen.getByText("Haridwar Jn")).toBeInTheDocument();
    expect(screen.queryByText("Ghaziabad")).not.toBeInTheDocument();
  });

  it("renders CLI flags documentation on /docs", () => {
    render(
      <MemoryRouter initialEntries={["/docs"]}>
        <App />
      </MemoryRouter>,
    );

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /architecture & setup guide/i,
      }),
    ).toBeInTheDocument();
    expect(screen.getByText("--json-out")).toBeInTheDocument();
  });
});
