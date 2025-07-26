import path from "node:path";
import { Item } from "klaw";
import fsPromises from "node:fs/promises";

export interface TimeData {
  timestamp: string;
  formatted: string;
}

export interface GeoData {
  latitude: number;
  longitude: number;
  altitude: number;
  latitudeSpan: number;
  longitudeSpan: number;
}

export interface DeviceFolder {
  localFolderName: string;
}

export interface MobileUpload {
  deviceFolder: DeviceFolder;
  deviceType: string;
}

export interface GooglePhotosOrigin {
  mobileUpload: MobileUpload;
}

export interface SupplementalMetadata {
  title: string;
  description: string;
  imageViews: string;
  creationTime: TimeData;
  photoTakenTime: TimeData;
  geoData: GeoData;
  geoDataExif: GeoData;
  url: string;
  googlePhotosOrigin: GooglePhotosOrigin;
}

export interface JsonStreamMetadataResult {
  metadata: SupplementalMetadata;
  item: Item;
}

// Async generator for extracting metadata
export async function* extractMetadataGenerator(
  source: AsyncIterable<Item>
): AsyncGenerator<JsonStreamMetadataResult> {
  for await (const item of source) {
    try {
      const metadataJson = await fsPromises.readFile(item.path, "utf-8");
      yield {
        metadata: JSON.parse(metadataJson),
        item,
      };
    } catch (error) {
      console.error(`Error processing ${item.path}:`, error);
    }
  }
}
