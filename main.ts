import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const elevatorRemark =
  "You hold the door for your friend but not your neighbor. Noted. I keep a list.";

const OUTPUT_DIRECTORY = "/output";
const ENTRY_FILENAME = "entry.txt";
const MIN_CHARACTERS = 1;
const MAX_CHARACTERS = 120;

function countCharacters(value: string): number {
  return [...value].length;
}

function assertGateShape(candidate: string): void {
  const length = countCharacters(candidate);
  if (length < MIN_CHARACTERS || length > MAX_CHARACTERS) {
    throw new Error(
      `entry must hold ${MIN_CHARACTERS}-${MAX_CHARACTERS} characters, got ${length}`,
    );
  }
  if (candidate.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
}

function assertUtf8RoundTrip(candidate: string): void {
  const encoded = Buffer.from(candidate, "utf8");
  const decoded = new TextDecoder("utf-8", { fatal: true }).decode(encoded);
  if (decoded !== candidate) {
    throw new Error("entry does not survive a UTF-8 round trip");
  }
}

function verifyWrittenEntry(expected: string): void {
  const onDisk = readFileSync(`${OUTPUT_DIRECTORY}/${ENTRY_FILENAME}`, "utf8");
  if (onDisk !== expected) {
    throw new Error("written entry differs from the intended text");
  }
  assertGateShape(onDisk);
  assertUtf8RoundTrip(onDisk);
}

function emitEntryFile(): void {
  assertGateShape(elevatorRemark);
  assertUtf8RoundTrip(elevatorRemark);
  mkdirSync(OUTPUT_DIRECTORY, { recursive: true });
  writeFileSync(`${OUTPUT_DIRECTORY}/${ENTRY_FILENAME}`, elevatorRemark, {
    encoding: "utf8",
  });
  verifyWrittenEntry(elevatorRemark);
}

emitEntryFile();
