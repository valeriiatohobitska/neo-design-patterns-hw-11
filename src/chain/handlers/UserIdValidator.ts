import { AbstractHandler } from "../AbstractHandler";
import { AccessLogRecord, DataRecord } from "../../models/DataRecord";

export class UserIdValidator extends AbstractHandler {
  protected process(record: DataRecord): DataRecord {
    const accessLog = record as AccessLogRecord;
    if (!accessLog.userId || accessLog.userId.trim() === "") {
      throw new Error("Invalid or missing userId");
    }
    return { ...accessLog, userId: accessLog.userId.trim() };
  }
}
