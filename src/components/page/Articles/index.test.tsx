// @vitest-environment jsdom

import { cleanup, render, screen } from "@testing-library/react";

import { afterEach, expect, it, vi } from "vitest";
import ArticlesPage from "./index";

vi.mock("~/consts/web-articles.json", () => ({
  default: [
    { No: "9", title: "以前の記事", url: "https://example.com/articles/9" },
    { No: "10", title: "最近の記事", url: "https://example.com/articles/10" },
  ],
}));

afterEach(cleanup);

it("記事を番号の降順で表示し、元の記事へリンクする", () => {
  render(<ArticlesPage />);

  const links = screen.getAllByRole("link");
  expect(links.map((link) => link.textContent)).toEqual([
    "最近の記事",
    "以前の記事",
  ]);
  expect(links[0]?.getAttribute("href")).toBe(
    "https://example.com/articles/10",
  );
  expect(links[0]?.getAttribute("target")).toBe("_blank");
});
