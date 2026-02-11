const MOCK_CONTRACT_DATA = {
    title: "Master Services Agreement",
    meta: {
        ref: "CN-2026-882",
        version: "DRAFT v2.1",
        date: "January 23, 2026",
        parties: {
            company: "Vertex Innovations Ltd.",
            provider: "Nebula Creative Studio"
        }
    },
    paragraphs: [
        "This MASTER SERVICES AGREEMENT (the \"Agreement\") is entered into as of January 23, 2026, by and between Vertex Innovations Ltd. (\"Company\") and Nebula Creative Studio (\"Provider\").",
        "1. Scope of Services. Provider agrees to perform the services described in one or more Statements of Work (\"SOW\") attached hereto. All Services shall be performed in a professional manner.",
        "2. Confidentiality. Each party acknowledges that it may have access to certain confidential information of the other party concerning the other party's business, plans, customers, technology, and products. Both parties agree to hold such information in strict confidence and not to disclose it to any third party without prior written consent.",
        "3. Intellectual Property Rights. Upon full payment, Provider hereby assigns to Company all right, title, and interest in and to any and all Deliverables. Provider retains no rights to the background technology used to create such Deliverables unless explicitly stated in an SOW.",
        "4. Indemnification. Provider shall indemnify and hold harmless Company from any claims arising out of Provider's negligence or willful misconduct in the performance of Services under this Agreement.",
        "5. Payment Terms. Company shall pay all undisputed invoices within thirty (30) days of receipt. Late payments shall accrue interest at a rate of 1.5% per month or the maximum rate permitted by law, whichever is lower.",
        "6. Termination. Either party may terminate this Agreement for convenience upon thirty (30) days written notice. In the event of such termination, Company shall pay Provider for all Services performed up to the date of termination.",
        "7. Governing Law. This Agreement shall be governed by the laws of the State of California, without regard to its conflict of laws principles. Any disputes arising under this Agreement shall be resolved in the federal or state courts located in San Francisco, California."
    ],
    comments: [
        {
            paragraph_index: 1,
            severity: "info",
            message: "The term 'professional manner' is subjective. We recommend defining specific acceptance criteria or referencing industry standards to avoid ambiguity."
        },
        {
            paragraph_index: 3,
            severity: "high",
            message: "Risk Alert: This assignment clause is very broad. As the Provider, you should ensure you retain ownership of your pre-existing IP and tools used to generate the deliverables."
        },
        {
            paragraph_index: 4,
            severity: "high",
            message: "Missing Mutual Indemnification: Currently, only the Provider indemnifies the Company. It is standard practice to request mutual indemnification to protect against the Company's misuse of deliverables."
        },
        {
            paragraph_index: 5,
            severity: "info",
            message: "Standard payment term is often 30 days, but you might want to negotiate for 15 days for better cash flow, or include a clause for suspension of services for non-payment."
        }
    ]
};