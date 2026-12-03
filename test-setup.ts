// App polyfills first, then the shared setup (zone.js comes from the "polyfills" option in angular.json).
import './projects/app/src/polyfills';
import '@tailormap-viewer/setup/test-setup.mjs';
import { vi } from 'vitest';

vi.mock('jsts/org/locationtech/jts/io', () => ({
  // eslint-disable-next-line @typescript-eslint/naming-convention
  WKTReader: class MockedWKTReader {
    public read(input: string) {
      return input;
    }
  },
  // eslint-disable-next-line @typescript-eslint/naming-convention
  WKTWriter: class MockedWKTWriter {
    public write(input: string) {
      return input;
    }
  },
  // eslint-disable-next-line @typescript-eslint/naming-convention
  OL3Parser: class MockedParser {
    public inject() {/*empty*/}
    public read(input: any) { return input; }
    public write(input: any) { return input; }
  },
}));

vi.mock('jsts/org/locationtech/jts/operation/buffer', () => ({
  // eslint-disable-next-line @typescript-eslint/naming-convention
  BufferOp: {
    bufferOp: (input: any) => input,
  },
}));
