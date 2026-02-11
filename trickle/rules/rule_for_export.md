When implementing export functionality:
- **Zero-Dependency DOCX**: Use the HTML-to-Word Blob technique for maximum compatibility when external libraries fail.
- **MIME Type**: Use `application/msword` for the Blob type.
- **Namespaces**: Always include `xmlns:o` and `xmlns:w` namespaces in the HTML header.
- **Styling**: Embed CSS directly in the `<head>` of the generated HTML string to control print margins and typography.
- **File Extension**: Save as `.doc` (Word 97-2003 Document) which Word handles perfectly by converting the HTML content.