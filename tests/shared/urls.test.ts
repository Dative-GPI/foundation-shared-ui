import { describe, expect, it } from "vitest";

import { NOTIFICATION_URL } from "../../src/shared/foundation-shared-services/config/urls/notifications";

describe("shared URLs", () => {
  it("encodes the notification id", () => {
    expect(NOTIFICATION_URL("a/b?c")).toBe("/api/foundation/shared/v1/notifications/a%2Fb%3Fc");
  });
});
