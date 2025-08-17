import { TimestampParser } from "../handlers/TimestampParser";
import { AmountParser } from "../handlers/AmountParser";
import { CurrencyNormalizer } from "../handlers/CurrencyNormalizer";
import { AbstractHandler } from "../AbstractHandler";

export function buildTransactionChain(): AbstractHandler {
  const timestamp = new TimestampParser();
  const amount = new AmountParser();
  const currency = new CurrencyNormalizer();
  
  timestamp.setNext(amount).setNext(currency);
  return timestamp;
}
