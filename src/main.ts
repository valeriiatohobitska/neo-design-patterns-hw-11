import * as fs from "fs/promises";
import { buildAccessLogChain } from "./chain/chains/AccessLogChain";
import { buildTransactionChain } from "./chain/chains/TransactionChain";
import { buildSystemErrorChain } from "./chain/chains/SystemErrorChain";
import { ProcessingMediator } from "./mediator/ProcessingMediator";
import { AccessLogWriter } from "./mediator/writers/AccessLogWriter";
import { TransactionWriter } from "./mediator/writers/TransactionWriter";
import { ErrorLogWriter } from "./mediator/writers/ErrorLogWriter";
import { RejectedWriter } from "./mediator/writers/RejectedWriter";
import { DataRecord } from "./models/DataRecord";

const handlerMap = {
  access_log: buildAccessLogChain,
  transaction: buildTransactionChain,
  system_error: buildSystemErrorChain,
};

async function main() {
  try {
    await fs.mkdir("src/output", { recursive: true });
    
    const rawData = await fs.readFile("src/data/records.json", "utf-8");
    const records: DataRecord[] = JSON.parse(rawData);
    
    console.log(`[INFO] Завантажено записів: ${records.length}`);
    
    const accessLogWriter = new AccessLogWriter();
    const transactionWriter = new TransactionWriter();
    const errorLogWriter = new ErrorLogWriter();
    const rejectedWriter = new RejectedWriter();
    
    const mediator = new ProcessingMediator(
      accessLogWriter,
      transactionWriter,
      errorLogWriter,
      rejectedWriter
    );
    
    let successCount = 0;
    let rejectedCount = 0;
    
    for (const record of records) {
      try {
        const chainBuilder = handlerMap[record.type];
        if (!chainBuilder) {
          throw new Error(`Unknown record type: ${record.type}`);
        }
        
        const handler = chainBuilder();
        const processedRecord = handler.handle(record);
        
        mediator.onSuccess(processedRecord);
        successCount++;
        
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : String(error);
        mediator.onRejected(record, errorMessage);
        rejectedCount++;
      }
    }
    
    await mediator.finalize();
    
    console.log(`[INFO] Успішно оброблено: ${successCount} записів`);
    if (rejectedCount > 0) {
      console.log(`[WARN] Відхилено з помилками: ${rejectedCount} записів`);
    }
    console.log(`[INFO] Звіт збережено у директорії output/`);
    
  } catch (error) {
    console.error("Помилка під час обробки:", error);
    process.exit(1);
  }
}

main();
