import { describe, expect, it } from "vitest";

import { innerAttrs, rootAttrs } from "../../src/shared/foundation-shared-components/utils/attrs";

describe("attrs", () => {
  const onKeydown = () => undefined;
  const attrs = { class: "probe", style: { width: "100px" }, maxWidth: "200px", onKeydown };

  it("gives the root everything but the listeners", () => {
    expect(rootAttrs(attrs)).toEqual({ class: "probe", style: { width: "100px" }, maxWidth: "200px" });
  });

  it("gives the inner element everything but class and style", () => {
    expect(innerAttrs(attrs)).toEqual({ maxWidth: "200px", onKeydown });
  });
});
