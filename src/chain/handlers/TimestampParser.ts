import { AbstractHandler } from "../AbstractHandler";
import { DataRecord } from "../../models/DataRecord";

export class TimestampParser extends AbstractHandler {
  protected process(record: DataRecord): DataRecord {
    if (!record.timestamp) {
      throw new Error("Missing timestamp");
    }
    
    try {
      const date = new Date(record.timestamp);
      if (isNaN(date.getTime())) {
        throw new Error("Invalid timestamp format");
      }
      return { ...record, timestamp: date.toISOString() };
    } catch (error) {
      throw new Error(`Invalid timestamp: ${record.timestamp}`);
    }
  }
}
