// @vitest-environment jsdom

import { TabGroup, TabList } from "@headlessui/react";
import {
  createMemoryHistory,
  createRootRoute,
  createRouter,
  RouterProvider,
} from "@tanstack/react-router";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";

import type { ReactNode } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import Tab from "./index";

beforeEach(() => {
  vi.spyOn(window, "scrollTo").mockImplementation(() => {});
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

function renderWithProviders(ui: ReactNode) {
  const routeTree = createRootRoute({
    component: () => (
      <TabGroup>
        <TabList>{ui}</TabList>
      </TabGroup>
    ),
  });
  const router = createRouter({
    routeTree,
    history: createMemoryHistory({ initialEntries: ["/"] }),
  });
  return render(<RouterProvider router={router} />);
}

describe("LinkTab", () => {
  it("テキストを表示する", async () => {
    renderWithProviders(<Tab text="Home" to="/" />);

    expect(await screen.findByRole("tab", { name: "Home" })).toBeTruthy();
  });

  it("isActive=true のとき active スタイルが付与される", async () => {
    renderWithProviders(<Tab text="Active" to="/" isActive />);
    const tab = await screen.findByRole("tab", { name: "Active" });
    expect(tab.classList.contains("border-b-2")).toBe(true);
  });

  it("isActive=false のとき active スタイルが付与されない", async () => {
    renderWithProviders(<Tab text="Inactive" to="/" isActive={false} />);
    const tab = await screen.findByRole("tab", { name: "Inactive" });
    expect(tab.classList.contains("border-b-2")).toBe(false);
  });

  it("クリックで onClick が呼ばれる", async () => {
    const handleClick = vi.fn();
    renderWithProviders(<Tab text="Click" to="/" onClick={handleClick} />);
    const tab = await screen.findByRole("tab", { name: "Click" });
    fireEvent.click(tab);
    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});
