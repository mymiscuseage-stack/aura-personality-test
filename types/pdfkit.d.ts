declare module "pdfkit" {
  import { Readable } from "stream";
  class PDFDocument extends Readable {
    constructor(options?: { margin?: number; size?: string });
    fontSize(size: number): this;
    font(name: string): this;
    text(text: string, options?: Record<string, unknown>): this;
    moveDown(count?: number): this;
    addPage(): this;
    end(): void;
  }
  export default PDFDocument;
}
