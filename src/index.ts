import process from "node:process";
import { Readable } from "node:stream";
import { pipeline } from "node:stream/promises";
import { getConfig } from "./config";
import { jsonStreamWalker } from "./filewalker";
import { extractMetadataGenerator } from "./metadata";
import { extractExifGenerator } from "./exif";

let counter = 0;

async function main(): Promise<void> {
  try {
    const config = getConfig();

    if (!config.rootPath) {
      console.error("Root path is not defined in the configuration.");
      process.exit(1);
    }
    const jsonWalkerStream = Readable.from(jsonStreamWalker(config.rootPath));

    // Use pipeline with async generators
    await pipeline(
      jsonWalkerStream,
      extractMetadataGenerator,
      extractExifGenerator,
      loggerGenerator
    );

    console.log(`Total entries processed: ${counter}`);
  } catch (error) {
    console.error("An error occurred during processing:", error);
    process.exit(1);
  }
}

// Async generator for logging results
async function* loggerGenerator(source: AsyncIterable<any>) {
  for await (const metadataResult of source) {
    console.log(metadataResult);
    counter++;
    console.log("Processed entry count:", counter);
  }
}

// Run the main function if this file is executed directly
if (require.main === module) {
  main();
}

export { main };
