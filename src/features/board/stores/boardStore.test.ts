import { beforeEach, describe, expect, it } from "vitest";
import { useBoardStore } from "./boardStore";

describe("boardStore", () => {
  beforeEach(() => {
    localStorage.clear();

    useBoardStore.setState({
      columns: {
        backlog: [],
        "in-progress": [],
        review: [],
        done: [],
      },
    });
  });

  it("adds a task", () => {
    useBoardStore.getState().addTask(1, "backlog");

    expect(
      useBoardStore.getState().columns.backlog,
    ).toContain(1);
  });

  it("moves a task between columns", () => {
    useBoardStore.getState().addTask(1, "backlog");

    useBoardStore
      .getState()
      .moveTask(1, "backlog", "in-progress", 0);

    const { columns } = useBoardStore.getState();

    expect(columns.backlog).not.toContain(1);
    expect(columns["in-progress"]).toContain(1);
  });

  it("deletes a task", () => {
    useBoardStore.getState().addTask(1, "backlog");

    useBoardStore.getState().deleteTask(1, "backlog");

    expect(
      useBoardStore.getState().columns.backlog,
    ).not.toContain(1);
  });
});