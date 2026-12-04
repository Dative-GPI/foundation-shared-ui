import { describe, expect, it } from "vitest";

import { innerAttrs, rootAttrs } from "../../src/shared/foundation-shared-components/utils/attrs";

describe("attrs", () => {
  const onKeydown = () => undefined;
  const attrs = { class: "probe", style: { width: "100px" }, placeholder: "Search", onKeydown };

  it("keeps class and style for the root", () => {
    expect(rootAttrs(attrs)).toEqual({ class: "probe", style: { width: "100px" } });
  });

  it("passes everything else to the inner element", () => {
    expect(innerAttrs(attrs)).toEqual({ placeholder: "Search", onKeydown });
  });
});
