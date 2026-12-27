// @vitest-environment jsdom

import { cleanup, render } from "@testing-library/react";

import { afterEach, describe, expect, it } from "vitest";
import Icon from "./index";

afterEach(cleanup);

describe("components/common/Icon", () => {
  it("デフォルトのサイズとカラーで Bars3Icon を描画する", () => {
    const { container } = render(<Icon type="BARS" />);
    const svg = container.querySelector("svg");

    expect(svg).not.toBeNull();
    expect(svg?.getAttribute("class")).toContain("size-6");
    expect(svg?.getAttribute("stroke")).toBe("currentColor");
  });

  it("size と strokeColor を指定できる", () => {
    const { container } = render(
      <Icon type="BARS" size={48} strokeColor="stroke-white" />,
    );
    const svg = container.querySelector("svg");

    expect(svg).not.toBeNull();
    expect(svg?.getAttribute("class")).toContain("size-12");
    expect(svg?.getAttribute("class")).toContain("stroke-white");
  });
});
