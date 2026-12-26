import { useEffect, useRef, useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import pdf from "../Assets/Resume.pdf";

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url,
).toString();

function Resume() {
  const container = useRef(null);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const fitToScreen = () => setWidth(container.current.clientWidth);
    fitToScreen();
    window.addEventListener("resize", fitToScreen);
    return () => window.removeEventListener("resize", fitToScreen);
  }, []);

  return (
    <div className="stack">
      <a
        className="button resume-download"
        href={pdf}
        target="_blank"
        rel="noreferrer"
      >
        Download PDF
      </a>
      <div ref={container} className="resume">
        <Document file={pdf} loading="Loading resume...">
          <Page
            pageNumber={1}
            width={width}
            renderTextLayer={false}
            renderAnnotationLayer={false}
          />
        </Document>
      </div>
    </div>
  );
}

export default Resume;
