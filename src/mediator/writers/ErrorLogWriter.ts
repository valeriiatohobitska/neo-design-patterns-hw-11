import { SystemErrorRecord } from "../../models/DataRecord";
import * as fs from "fs/promises";

export class ErrorLogWriter {
  private lines: string[] = [];
  
  write(record: SystemErrorRecord) {
    this.lines.push(JSON.stringify(record));
  }
  
  async finalize() {
    if (this.lines.length > 0) {
      await fs.writeFile(
        "src/output/system_errors.jsonl",
        this.lines.join("\n")
      );
    }
  }
}
