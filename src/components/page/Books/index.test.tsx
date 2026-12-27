// @vitest-environment jsdom

import { cleanup, render, screen } from "@testing-library/react";

import { afterEach, expect, it, vi } from "vitest";
import BooksPage from "./index";

vi.mock("~/consts/books.json", () => ({
  default: [
    { No: "9", title: "以前の本", url: "https://example.com/books/9" },
    { No: "10", title: "最近の本", url: "https://example.com/books/10" },
  ],
}));

afterEach(cleanup);

it("書籍を番号の降順で表示し、書籍のページへリンクする", () => {
  render(<BooksPage />);

  const links = screen.getAllByRole("link");
  expect(links.map((link) => link.textContent)).toEqual([
    "最近の本",
    "以前の本",
  ]);
  expect(links[0]?.getAttribute("href")).toBe("https://example.com/books/10");
  expect(links[0]?.getAttribute("target")).toBe("_blank");
});
