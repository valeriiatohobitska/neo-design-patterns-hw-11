import { DataRecord } from "../../models/DataRecord";
import * as fs from "fs/promises";

export class RejectedWriter {
  private lines: string[] = [];
  
  write(record: DataRecord, error: string) {
    const rejectedRecord = {
      originalRecord: record,
      error: error,
    };

    this.lines.push(JSON.stringify(rejectedRecord));
  }
  
  async finalize() {
    if (this.lines.length > 0) {
      await fs.writeFile(
        "src/output/rejected.jsonl",
        this.lines.join("\n")
      );
    }
  }
}
