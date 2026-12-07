import { describe, expect, it } from "vitest";

import { AggregationType } from "@dative-gpi/foundation-shared-domain/enums";
// Imported from its file: the models index pulls the services, which need a browser.
import { ChartOperand, type ChartOperandDTO } from "@dative-gpi/foundation-core-domain/models/charts/chartOperand";

const dto: ChartOperandDTO = {
  id: "1",
  chartId: "chart",
  hiddenCode: "A",
  chartSerieHiddenCode: "S",
  name: "Operand",
  dataCategoryId: "category",
  index: 0
};

// null is how the library says "no value": an operand without aggregation holds null, whatever the API sent.
describe("ChartOperand", () => {
  it("holds null when the API sends no aggregation", () => {
    expect(new ChartOperand(dto).aggregation).toBeNull();
    expect(new ChartOperand({ ...dto, aggregation: null }).aggregation).toBeNull();
  });

  it("keeps the aggregation the API sends", () => {
    expect(new ChartOperand({ ...dto, aggregation: AggregationType.Sum }).aggregation).toBe(AggregationType.Sum);
  });
});
