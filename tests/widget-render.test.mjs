import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import vm from "node:vm";

test("book titles use a transparent canvas when composited onto colored spines", () => {
  class DrawContext {
    constructor() { this.opaque = true; }
    setTextAlignedCenter() {}
    setFont() {}
    setTextColor() {}
    drawTextInRect() {}
    getImage() { return { opaque: this.opaque }; }
  }
  class Rect {
    constructor(x, y, width, height) { Object.assign(this, { x, y, width, height }); }
  }
  class Size {
    constructor(width, height) { Object.assign(this, { width, height }); }
  }
  const context = vm.createContext({
    DrawContext, Rect, Size,
    Font: class {},
    Color: class {},
  });
  const source = fs.readFileSync(new URL("../widget/Bookhouse.js", import.meta.url), "utf8");
  vm.runInContext(source.replace(/await main\(\);\s*Script\.complete\(\);\s*$/, "") +
    "\nglobalThis.drawBookForTest = drawBook;", context);
  const images = [];
  const shelf = {
    setFillColor() {},
    fillRect() {},
    setFont() {},
    setTextColor() {},
    drawTextInRect() {},
    drawImageInRect(image) { images.push(image); },
  };
  context.drawBookForTest(shelf, {
    id: "sample-book", title: "A Book for Testing", pages: 200, current_page: 50,
  }, 15, 122, 96);
  assert.equal(images.length, 1);
  assert.equal(images[0].opaque, false, "The title image must preserve alpha over its book cover.");
});
