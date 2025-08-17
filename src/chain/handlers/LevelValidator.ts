import { AbstractHandler } from "../AbstractHandler";
import { SystemErrorRecord, DataRecord } from "../../models/DataRecord";

const allowed = ["info", "warning", "critical"];

export class LevelValidator extends AbstractHandler {
  protected process(record: DataRecord): DataRecord {
    const systemError = record as SystemErrorRecord;
    
    if (!systemError.level || !allowed.includes(systemError.level)) {
      throw new Error(`Invalid error level: ${systemError.level}. Must be one of: ${allowed.join(", ")}`);
    }
    
    return systemError;
  }
}
