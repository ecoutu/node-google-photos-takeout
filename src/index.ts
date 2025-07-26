import { jsonStreamWalker } from "./filewalker";
let counter = 0;
const loggerStream = async function () {
  for await (const entry of jsonStreamWalker(
    "/trunk/backups/google.com/emma.coutu.io/2024-04-24/Takeout/Google Photos"
  )) {
    console.log(entry.path);
    counter++;
  }
};

/**
 * Main entry point for the application
 */

async function main(): Promise<void> {
  await loggerStream();
  console.log(`Total entries processed: ${counter}`);
}

// Run the main function if this file is executed directly
if (require.main === module) {
  main();
}

export { main };
