import { AbstractHandler } from "../AbstractHandler";
import { TransactionRecord, DataRecord } from "../../models/DataRecord";

export class CurrencyNormalizer extends AbstractHandler {
  protected process(record: DataRecord): DataRecord {
    const transaction = record as TransactionRecord;
    
    if (!transaction.currency || transaction.currency.trim() === "") {
      throw new Error("Missing or empty currency");
    }
    
    const normalizedCurrency = transaction.currency.trim().toUpperCase();
    
    if (!/^[A-Z]{3}$/.test(normalizedCurrency)) {
      throw new Error(`Invalid currency format: ${transaction.currency}`);
    }
    
    return { ...transaction, currency: normalizedCurrency };
  }
}
