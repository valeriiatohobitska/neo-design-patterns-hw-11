import { AbstractHandler } from "../AbstractHandler";
import { AccessLogRecord, DataRecord } from "../../models/DataRecord";

const ipv4Regex =
  /^(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/;

export class IpValidator extends AbstractHandler {
  protected process(record: DataRecord): DataRecord {
    const accessLog = record as AccessLogRecord;
    if (!accessLog.ip || !ipv4Regex.test(accessLog.ip)) {
      throw new Error(`Invalid IP address: ${accessLog.ip}`);
    }
    return accessLog;
  }
}
