import klaw from "klaw";

export const jsonStreamWalker = async function* (
  path: string
): AsyncGenerator<{ path: string; stats: { isDirectory: () => boolean } }> {
  for await (const file of klaw(path)) {
    if (file.stats.isDirectory() || !file.path.endsWith(".json")) {
      continue;
    }
    yield file;
  }
};
