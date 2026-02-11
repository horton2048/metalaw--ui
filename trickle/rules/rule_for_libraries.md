When using docx library
- Always use version 8.0.0 or higher (e.g., 8.5.0) to ensure stability and better API support.
- Use object-based constructors for all classes (e.g., `new CommentRangeStart({ id })` instead of `new CommentRangeStart(id)`).
- Use `https://cdn.jsdelivr.net/npm/docx@8.5.0/build/index.js` for the browser environment as it reliably exposes the global `docx` object.

When generating PDFs with multi-language support (e.g., Chinese, Japanese)
- Prefer `html2pdf.js` (which combines html2canvas and jsPDF) over raw `jsPDF`.
- Raw `jsPDF` requires explicit font loading for non-ASCII characters, which is difficult to manage in pure frontend environments without external assets.
- `html2pdf.js` renders the DOM as an image/canvas, ensuring that whatever the user sees (including complex scripts and fonts) is preserved in the PDF.