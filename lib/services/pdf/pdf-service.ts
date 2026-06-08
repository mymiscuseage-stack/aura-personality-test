import type { PdfResultPayload } from "@/lib/types/domain";

export type PdfDocumentSections = {
  coverPage: boolean;
  executiveSummary: boolean;
  scoreBreakdown: boolean;
  resultInterpretation: boolean;
  strengthMap: boolean;
  blindSpotMap: boolean;
  growthRoadmap: boolean;
  actionPlan: boolean;
};

export type PdfGenerationResult = {
  storagePath: string;
  fileName: string;
  mimeType: string;
  sections: PdfDocumentSections;
  pdfBuffer: Buffer;
};

export class PdfService {
  async generateResultPdf(payload: PdfResultPayload): Promise<PdfGenerationResult> {
    // Dynamic import for pdfkit (only available at runtime on server)
    const PDFDocument = (await import("pdfkit")).default;
    const doc = new PDFDocument({ margin: 50, size: "A4" });
    const chunks: Buffer[] = [];

    return new Promise((resolve, reject) => {
      doc.on("data", (chunk: Buffer) => chunks.push(chunk));
      doc.on("end", () => {
        const pdfBuffer = Buffer.concat(chunks);
        resolve({
          storagePath: `pdf-exports/${payload.sessionId}.pdf`,
          fileName: `result-${payload.sessionId}.pdf`,
          mimeType: "application/pdf",
          sections: {
            coverPage: true,
            executiveSummary: true,
            scoreBreakdown: true,
            resultInterpretation: true,
            strengthMap: true,
            blindSpotMap: true,
            growthRoadmap: true,
            actionPlan: true,
          },
          pdfBuffer,
        });
      });
      doc.on("error", reject);

      // Cover Page
      doc.fontSize(28).font("Helvetica-Bold").text("Personality Assessment Report", {
        align: "center",
      });
      doc.moveDown(2);
      doc.fontSize(14).font("Helvetica").text(`Generated: ${new Date(payload.generatedAt).toLocaleDateString("id-ID")}`, {
        align: "center",
      });
      doc.moveDown(0.5);
      doc.fontSize(14).font("Helvetica").text(`Session ID: ${payload.sessionId}`, {
        align: "center",
      });
      doc.addPage();

      // Executive Summary
      if (payload.executiveSummary) {
        doc.fontSize(18).font("Helvetica-Bold").text("Executive Summary");
        doc.moveDown();
        doc.fontSize(12).font("Helvetica").text(payload.executiveSummary);
        doc.addPage();
      }

      // Score Breakdown
      const breakdown = payload.scoreBreakdown;
      if (breakdown && breakdown.dimensions) {
        doc.fontSize(18).font("Helvetica-Bold").text("Score Breakdown");
        doc.moveDown();
        for (const [dim, val] of Object.entries(breakdown.dimensions)) {
          doc.fontSize(12).font("Helvetica").text(`  ${dim}: ${val}`);
        }
        if (breakdown.notes?.length) {
          doc.moveDown();
          doc.fontSize(12).font("Helvetica-Bold").text("Notes:");
          for (const note of breakdown.notes) {
            doc.fontSize(11).font("Helvetica").text(`  • ${note}`);
          }
        }
        doc.addPage();
      }

      // Interpretation
      const interp = payload.interpretation;
      if (interp) {
        doc.fontSize(18).font("Helvetica-Bold").text("Detailed Interpretation");
        doc.moveDown();
        doc.fontSize(12).font("Helvetica").text(interp.personalityProfile || "Interpretation not available");
        doc.addPage();

        // Strengths
        if (interp.strengths?.length) {
          doc.fontSize(16).font("Helvetica-Bold").text("Strengths");
          doc.moveDown();
          for (const s of interp.strengths) {
            doc.fontSize(12).font("Helvetica").text(`  • ${s}`);
          }
          doc.addPage();
        }

        // Blind Spots
        if (interp.blindSpots?.length) {
          doc.fontSize(16).font("Helvetica-Bold").text("Blind Spots");
          doc.moveDown();
          for (const b of interp.blindSpots) {
            doc.fontSize(12).font("Helvetica").text(`  • ${b}`);
          }
          doc.addPage();
        }

        // Leadership
        if (interp.leadershipInsight) {
          doc.fontSize(16).font("Helvetica-Bold").text("Leadership Insight");
          doc.moveDown();
          doc.fontSize(12).font("Helvetica").text(interp.leadershipInsight);
          doc.addPage();
        }

        // Teamwork
        if (interp.teamworkInsight) {
          doc.fontSize(16).font("Helvetica-Bold").text("Teamwork Style");
          doc.moveDown();
          doc.fontSize(12).font("Helvetica").text(interp.teamworkInsight);
          doc.addPage();
        }

        // Growth Roadmap
        if (interp.growthRoadmap?.length) {
          doc.fontSize(16).font("Helvetica-Bold").text("Growth Roadmap");
          doc.moveDown();
          for (let i = 0; i < interp.growthRoadmap.length; i++) {
            doc.fontSize(12).font("Helvetica").text(`${i + 1}. ${interp.growthRoadmap[i]}`);
          }
          doc.addPage();
        }

        // Action Plan
        if (interp.recommendedActionPlan?.length) {
          doc.fontSize(16).font("Helvetica-Bold").text("Action Plan");
          doc.moveDown();
          for (let i = 0; i < interp.recommendedActionPlan.length; i++) {
            doc.fontSize(12).font("Helvetica").text(`${i + 1}. ${interp.recommendedActionPlan[i]}`);
          }
          doc.addPage();
        }
      }

      doc.end();
    });
  }
}

export const pdfService = new PdfService();
