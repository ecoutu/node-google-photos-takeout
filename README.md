# Google Photos Takeout Processor

A TypeScript-based tool for processing Google Photos takeout data, extracting metadata from JSON files and combining it with EXIF data from corresponding image files using streaming pipelines.

When I started this project, I was using a simple exif reader that did not show the full EXIF data. I wanted to implement a solution for reading the metadata files from Google Photos takeout, and updating the EXIF data of each photo.

During the process, I discovered that the EXIF data was infact complete. The final part of the project was to combine the metadata from the JSON files with the EXIF data from the image files, and output a single object containing both.

## Features

- **Streaming Architecture**: Processes files efficiently using Node.js streams and async generators
- **Metadata Extraction**: Parses Google Photos supplemental metadata JSON files
- ~~**EXIF Data Integration**: Extracts and combines EXIF data from image files using exiftool~~
- **Type-Safe**: Full TypeScript support with comprehensive interfaces
- **Memory Efficient**: Processes files one at a time without loading everything into memory

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd node-google-photos-takeout
```

2. Install dependencies:
```bash
npm install
```

3. Build the project:
```bash
npm run build
```

## Prerequisites

- Node.js 18+ (for native stream support)
- ExifTool (automatically installed via `exiftool-vendored`)

## Configuration

Create a `.env` file in the root directory:

```env
ROOT_PATH=./data
```

Or set the environment variable directly:
```bash
export ROOT_PATH=/path/to/your/google-photos-takeout/data
```

## Usage

### Command Line

```bash
# Build and run
npm run build
npm start

# Development mode with auto-reload
npm run dev

# Watch mode for development
npm run watch
```

### Programmatic Usage

```typescript
import { main } from './dist/index.js';

await main();
```

## Data Structure

### Input: Google Photos Supplemental Metadata

The tool processes JSON files with structure like:

```json
{
  "title": "PXL_20210510_125741940.jpg",
  "description": "",
  "imageViews": "1",
  "creationTime": {
    "timestamp": "1620731316",
    "formatted": "May 11, 2021, 11:08:36 AM UTC"
  },
  "photoTakenTime": {
    "timestamp": "1620651461",
    "formatted": "May 10, 2021, 12:57:41 PM UTC"
  },
  "geoData": {
    "latitude": 45.514527799999996,
    "longitude": -73.575375,
    "altitude": 17.37,
    "latitudeSpan": 0.0,
    "longitudeSpan": 0.0
  },
  "url": "https://photos.google.com/photo/...",
  "googlePhotosOrigin": {
    "mobileUpload": {
      "deviceFolder": {
        "localFolderName": ""
      },
      "deviceType": "ANDROID_PHONE"
    }
  }
}
```

### Output: Combined Metadata + EXIF

The tool outputs combined data with both Google Photos metadata and EXIF data and simply logs it to the console. The output structure is:

```typescript
{
  metadata: SupplementalMetadata,  // Google Photos metadata
  item: Item,                      // File system information
  exifData: Record<string, any>    // EXIF data from image file
}
```

## Architecture

The application uses a streaming pipeline architecture:

```
JSON Files → Extract Metadata → Extract EXIF → Logger → Output
    ↓              ↓               ↓          ↓
File Walker → Parse JSON → Read EXIF → Log & Count
```

### Key Components

- **`filewalker.ts`**: Async generator for discovering JSON files
- **`metadata.ts`**: Extracts and parses Google Photos metadata
- **`exif.ts`**: Reads EXIF data from corresponding image files
- **`index.ts`**: Main pipeline orchestration

### TypeScript Interfaces

```typescript
interface SupplementalMetadata {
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

interface ExifData extends JsonStreamMetadataResult {
  exifData: Record<string, any>;
}
```

## Scripts

- `npm run build` - Compile TypeScript to JavaScript
- `npm start` - Run the compiled application
- `npm run dev` - Run in development mode with ts-node
- `npm run watch` - Build in watch mode
- `npm run clean` - Remove build artifacts

## Error Handling

The application includes comprehensive error handling:

- **Pipeline Level**: Try-catch around the entire pipeline
- **File Level**: Individual file errors don't stop processing
- **Graceful Degradation**: Missing EXIF data results in empty object, not failure

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

MIT

## Troubleshooting

### ExifTool Issues
If you encounter ExifTool-related errors, ensure it's properly installed (it should be bundled with the `exiftool-vendored` dependency):
```bash
# The exiftool-vendored package should handle this automatically
# but you can also install system-wide:
brew install exiftool  # macOS
sudo apt install exiftool  # Ubuntu/Debian
```

### Memory Issues
For large datasets, the streaming architecture should handle memory efficiently. If you still encounter issues:
- Increase Node.js memory limit: `node --max-old-space-size=4096 dist/index.js`
- Process subdirectories separately

### File Path Issues
Ensure the JSON files and corresponding image files are in the same directory. The tool looks for images based on the `title` field in the JSON metadata.
