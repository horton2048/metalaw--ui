/**
 * Uses Mammoth.js to extract raw text from a DOCX file buffer.
 */
window.parseDocxToText = async function(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = function(event) {
            const arrayBuffer = event.target.result;
            mammoth.extractRawText({ arrayBuffer: arrayBuffer })
                .then(function(result) {
                    resolve(result.value); // The raw text
                })
                .catch(function(err) {
                    reject(err);
                });
        };
        reader.onerror = reject;
        reader.readAsArrayBuffer(file);
    });
};

/**
 * Normalizes text for comparison by removing punctuation and extra whitespace.
 */
window.normalizeText = function(text) {
    if (!text) return "";
    return text.toLowerCase().replace(/[^\w\u4e00-\u9fa5]+/g, ""); // Keep alphanumeric and Chinese characters
};

/**
 * Calculates a simple similarity score (0-1) between a quote and a paragraph.
 * Uses a token overlap approach which is robust enough for this use case.
 */
window.calculateSimilarity = function(paragraphText, quoteText) {
    if (!paragraphText || !quoteText) return 0;
    
    const normPara = window.normalizeText(paragraphText);
    const normQuote = window.normalizeText(quoteText);

    if (normPara.includes(normQuote) || normQuote.includes(normPara)) {
        return 1.0; // Perfect containment
    }

    // If not direct containment, check for significant overlap
    const minLen = Math.min(normPara.length, normQuote.length);
    if (minLen < 10) return 0; // Too short to be sure

    // Check if the beginning of the quote matches anywhere in the paragraph
    const quoteStart = normQuote.substring(0, Math.min(50, normQuote.length));
    if (normPara.includes(quoteStart)) return 0.9;

    // Check if the end of the quote matches
    const quoteEnd = normQuote.substring(Math.max(0, normQuote.length - 50));
    if (normPara.includes(quoteEnd)) return 0.9;

    return 0;
};

/**
 * Injects AI comments directly into the original DOCX file.
 */
window.generateAnnotatedDocx = async function(originalFile, analysisResults, outputFilename = "Reviewed_Contract.docx") {
    try {
        const zip = await JSZip.loadAsync(originalFile);
        
        // 1. Flatten all comments into a single list
        const allComments = [];
        const categories = [
            { key: 'critical', label: 'Critical' },
            { key: 'legal', label: 'Legal' },
            { key: 'ambiguity', label: 'Ambiguity' },
            { key: 'format', label: 'Format' }
        ];

        categories.forEach(cat => {
            if (analysisResults[cat.key]) {
                analysisResults[cat.key].forEach(item => {
                    if (item.quote && item.issue) {
                        allComments.push({
                            quote: item.quote,
                            message: `[${cat.label.toUpperCase()}] ${item.issue}`,
                            author: "Contract AI",
                            originalCategory: cat.key
                        });
                    }
                });
            }
        });

        // 2. Prepare XML Parser/Serializer
        const parser = new DOMParser();
        const serializer = new XMLSerializer();
        const ignoreNamespace = "http://schemas.openxmlformats.org/wordprocessingml/2006/main";

        // 3. Process 'word/document.xml' to find where to insert comment references
        const docXmlStr = await zip.file("word/document.xml").async("string");
        const docDom = parser.parseFromString(docXmlStr, "application/xml");
        const paragraphs = docDom.getElementsByTagName("w:p");

        let nextCommentId = 1;
        const newCommentsForXml = []; 
        
        // Pre-compute normalized paragraph texts
        const paraData = [];
        for (let i = 0; i < paragraphs.length; i++) {
            paraData.push({
                index: i,
                text: paragraphs[i].textContent,
                node: paragraphs[i]
            });
        }

        allComments.forEach(comment => {
            let bestMatchIndex = -1;
            let maxScore = 0;

            for (let i = 0; i < paraData.length; i++) {
                const score = window.calculateSimilarity(paraData[i].text, comment.quote);
                if (score > maxScore) {
                    maxScore = score;
                    bestMatchIndex = i;
                }
            }

            if (maxScore > 0.5 && bestMatchIndex !== -1) {
                const targetP = paraData[bestMatchIndex].node;
                const tempId = nextCommentId++;

                const run = docDom.createElementNS(ignoreNamespace, "w:r");
                const ref = docDom.createElementNS(ignoreNamespace, "w:commentReference");
                ref.setAttribute("w:id", tempId);
                run.appendChild(ref);
                
                targetP.appendChild(run);

                newCommentsForXml.push({
                    id: tempId,
                    message: comment.message,
                    author: comment.author,
                    date: new Date().toISOString()
                });
            }
        });

        // 5. Handle 'word/comments.xml'
        let commentsXmlStr = null;
        let commentsDom = null;
        
        if (zip.file("word/comments.xml")) {
            commentsXmlStr = await zip.file("word/comments.xml").async("string");
            commentsDom = parser.parseFromString(commentsXmlStr, "application/xml");
        } else {
            commentsXmlStr = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
                <w:comments xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
                </w:comments>`;
            commentsDom = parser.parseFromString(commentsXmlStr, "application/xml");
            await ensureCommentsSetup(zip, parser, serializer);
        }

        const existingComments = commentsDom.getElementsByTagName("w:comment");
        let maxId = 0;
        for (let i = 0; i < existingComments.length; i++) {
            const id = parseInt(existingComments[i].getAttribute("w:id") || "0");
            if (id > maxId) maxId = id;
        }

        const idMap = new Map(); 

        newCommentsForXml.forEach(nc => {
            const realId = ++maxId;
            idMap.set(nc.id, realId);

            const commentNode = commentsDom.createElementNS(ignoreNamespace, "w:comment");
            commentNode.setAttribute("w:id", realId);
            commentNode.setAttribute("w:author", nc.author);
            commentNode.setAttribute("w:date", nc.date);

            const p = commentsDom.createElementNS(ignoreNamespace, "w:p");
            const r = commentsDom.createElementNS(ignoreNamespace, "w:r");
            const t = commentsDom.createElementNS(ignoreNamespace, "w:t");
            t.textContent = nc.message;

            r.appendChild(t);
            p.appendChild(r);
            commentNode.appendChild(p);

            commentsDom.documentElement.appendChild(commentNode);
        });

        // Update document.xml IDs
        const allRefs = docDom.getElementsByTagName("w:commentReference");
        for (let i = 0; i < allRefs.length; i++) {
            const oldId = parseInt(allRefs[i].getAttribute("w:id"));
            if (idMap.has(oldId)) {
                allRefs[i].setAttribute("w:id", idMap.get(oldId));
            }
        }

        // 6. Write back
        zip.file("word/document.xml", serializer.serializeToString(docDom));
        zip.file("word/comments.xml", serializer.serializeToString(commentsDom));

        // 7. Save
        const blob = await zip.generateAsync({type: "blob", mimeType: "application/vnd.openxmlformats-officedocument.wordprocessingml.document"});
        
        if (window.saveAs) {
            window.saveAs(blob, outputFilename);
        } else {
            const url = URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = outputFilename;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        }

    } catch (e) {
        console.error("Docx Injection Failed:", e);
        alert("Could not inject comments into the original file. Please try again.");
    }
};

/**
 * Helper to ensure [Content_Types].xml and .rels support comments
 */
async function ensureCommentsSetup(zip, parser, serializer) {
    const ignoreNamespace = "http://schemas.openxmlformats.org/package/2006/content-types";
    const relsNamespace = "http://schemas.openxmlformats.org/package/2006/relationships";

    // 1. [Content_Types].xml
    if (zip.file("[Content_Types].xml")) {
        const ctXml = await zip.file("[Content_Types].xml").async("string");
        const ctDom = parser.parseFromString(ctXml, "application/xml");
        const types = ctDom.getElementsByTagName("Types")[0];
        
        let hasComments = false;
        const overrides = ctDom.getElementsByTagName("Override");
        for (let i = 0; i < overrides.length; i++) {
            if (overrides[i].getAttribute("PartName") === "/word/comments.xml") {
                hasComments = true;
                break;
            }
        }

        if (!hasComments) {
            const override = ctDom.createElementNS(ignoreNamespace, "Override");
            override.setAttribute("PartName", "/word/comments.xml");
            override.setAttribute("ContentType", "application/vnd.openxmlformats-officedocument.wordprocessingml.comments+xml");
            types.appendChild(override);
            zip.file("[Content_Types].xml", serializer.serializeToString(ctDom));
        }
    }

    // 2. word/_rels/document.xml.rels
    if (zip.file("word/_rels/document.xml.rels")) {
        const relsXml = await zip.file("word/_rels/document.xml.rels").async("string");
        const relsDom = parser.parseFromString(relsXml, "application/xml");
        const rels = relsDom.getElementsByTagName("Relationships")[0];
        
        let maxIdVal = 0;
        const relationships = relsDom.getElementsByTagName("Relationship");
        let hasCommentsRel = false;

        for (let i = 0; i < relationships.length; i++) {
            const rId = relationships[i].getAttribute("Id");
            const val = parseInt(rId.replace("rId", ""));
            if (val > maxIdVal) maxIdVal = val;
            
            if (relationships[i].getAttribute("Target") === "comments.xml") {
                hasCommentsRel = true;
            }
        }

        if (!hasCommentsRel) {
            const newRel = relsDom.createElementNS(relsNamespace, "Relationship");
            newRel.setAttribute("Id", "rId" + (maxIdVal + 1));
            newRel.setAttribute("Type", "http://schemas.openxmlformats.org/officeDocument/2006/relationships/comments");
            newRel.setAttribute("Target", "comments.xml");
            rels.appendChild(newRel);
            zip.file("word/_rels/document.xml.rels", serializer.serializeToString(relsDom));
        }
    }
}