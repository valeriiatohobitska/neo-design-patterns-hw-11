import { AbstractHandler } from "../AbstractHandler";
import { TransactionRecord, DataRecord } from "../../models/DataRecord";

export class AmountParser extends AbstractHandler {
  protected process(record: DataRecord): DataRecord {
    const transaction = record as TransactionRecord;
    let amount: number;
    
    if (typeof transaction.amount === 'string') {
      amount = parseFloat(transaction.amount);
    } else {
      amount = transaction.amount;
    }
    
    if (isNaN(amount) || amount <= 0) {
      throw new Error(`Invalid amount: ${transaction.amount}`);
    }
    
    return { ...transaction, amount };
  }
}
