import klaw, { Item } from "klaw";
import path from "node:path";

type JsonStreamItem = Item;

export const jsonStreamWalker = async function* (
  rootPath: string
): AsyncGenerator<JsonStreamItem> {
  if (!rootPath) {
    throw new Error("Root path is not defined");
  }
  for await (const item of klaw(rootPath)) {
    if (
      item.stats.isDirectory() ||
      !path.extname(item.path).endsWith(".json") ||
      path.basename(item.path) === "metadata.json"
    ) {
      continue;
    }
    yield item;
  }
};
