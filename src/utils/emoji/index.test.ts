import { afterEach, describe, expect, it, vi } from "vitest";
import { getRandomEmoji } from "./index";

afterEach(() => vi.restoreAllMocks());

describe("getRandomEmoji", () => {
  it("1文字の文字列を返すこと", () => {
    vi.spyOn(Math, "random").mockReturnValue(0);
    const emoji = getRandomEmoji();
    expect(typeof emoji).toBe("string");
    expect([...emoji].length).toBe(1); // サロゲートペアも考慮して配列化して長さを確認
  });

  it.each([
    [0, 0x1f300],
    [1 - Number.EPSILON, 0x1facf],
  ])("乱数 %s に対応する範囲の端の文字を返すこと", (random, codePoint) => {
    vi.spyOn(Math, "random").mockReturnValue(random);
    expect(getRandomEmoji()).toBe(String.fromCodePoint(codePoint));
  });

  it("欠損文字グリフ（🣆）を返さないこと", () => {
    const randomForMissingGlyph =
      (0x1f8c6 - 0x1f300 + 0.5) / (0x1fad0 - 0x1f300);
    vi.spyOn(Math, "random")
      .mockReturnValueOnce(randomForMissingGlyph)
      .mockReturnValue(0);

    expect(getRandomEmoji()).toBe(String.fromCodePoint(0x1f300));
  });
});
