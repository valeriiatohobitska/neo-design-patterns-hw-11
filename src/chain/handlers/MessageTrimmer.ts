import { AbstractHandler } from "../AbstractHandler";
import { SystemErrorRecord, DataRecord } from "../../models/DataRecord";

export class MessageTrimmer extends AbstractHandler {
  protected process(record: DataRecord): DataRecord {
    const systemError = record as SystemErrorRecord;
    
    if (!systemError.message) {
      throw new Error("Missing message field");
    }
    
    const trimmedMessage = systemError.message.trim();
    
    if (trimmedMessage === "") {
      throw new Error("Empty message after trimming");
    }
    
    const maxLength = 250;
    const finalMessage = trimmedMessage.length > maxLength 
      ? trimmedMessage.substring(0, maxLength) + "..."
      : trimmedMessage;
    
    return { ...systemError, message: finalMessage };
  }
}
