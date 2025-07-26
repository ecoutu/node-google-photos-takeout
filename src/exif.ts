import { ExifTool, exiftool } from "exiftool-vendored";
import { JsonStreamMetadataResult } from "./metadata";
import path from "node:path";

const exif = new ExifTool({
  taskTimeoutMillis: 10000,
  maxProcs: 8,
});

export interface ExifData extends JsonStreamMetadataResult {
  exifData: Record<string, any>;
}

export async function extractExifData(
  filePath: string
): Promise<Record<string, any>> {
  try {
    const metadata = await exif.read(filePath);
    return metadata;
  } catch (error) {
    console.error(`Error reading EXIF data from ${filePath}:`, error);
    return {};
  }
}

export async function* extractExifGenerator(
  source: AsyncIterable<JsonStreamMetadataResult>
): AsyncGenerator<ExifData> {
  for await (const item of source) {
    try {
      const jsonDir = path.dirname(item.item.path);
      const imagePath = path.join(jsonDir, item.metadata.title);

      const exifData = await extractExifData(imagePath);
      yield {
        ...item,
        exifData,
      };
    } catch (error) {
      console.error(`Error processing ${item.item.path}:`, error);
      // Yield the item without EXIF data on error
      yield {
        ...item,
        exifData: {},
      };
    }
  }
  await exif.end();
}
