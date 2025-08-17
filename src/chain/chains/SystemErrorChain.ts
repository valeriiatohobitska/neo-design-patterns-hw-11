import { TimestampParser } from "../handlers/TimestampParser";
import { LevelValidator } from "../handlers/LevelValidator";
import { MessageTrimmer } from "../handlers/MessageTrimmer";
import { AbstractHandler } from "../AbstractHandler";

export function buildSystemErrorChain(): AbstractHandler {
  const timestamp = new TimestampParser();
  const level = new LevelValidator();
  const message = new MessageTrimmer();
  
  timestamp.setNext(level).setNext(message);
  return timestamp;
}
