function DocumentViewer({ status, data, isReady, onProcessingComplete }) {
    // Determine the content to display based on status
    const isProcessing = status === 'PROCESSING';
    const isReview = status === 'REVIEW';
    
    // During IDLE, we don't render anything.
    if (status === 'IDLE') return null;

    return (
        <div className="w-full" data-name="document-viewer" data-file="components/DocumentViewer.js">
            {/* 
               When Processing: Show Intelligence Grid
               Pass down the completion signals
            */}
            {isProcessing && (
                <div className="fixed inset-0 z-40 bg-paper flex items-center justify-center">
                    <ProcessingGrid isReady={isReady} onComplete={onProcessingComplete} />
                </div>
            )}

            {/* When Review: Actual Content with Fade In */}
            {isReview && data && (
                <div className="opacity-100 translate-y-0">
                    <div className="fade-in">
                        {/* Document Header */}
                        <div className="mb-12 border-b border-gray-100 pb-8">
                            <h1 className="font-serif text-3xl text-main mb-4 leading-tight">
                                {data.title}
                            </h1>
                            <div className="flex justify-between items-end text-xs text-gray-400 font-sans uppercase tracking-widest">
                                <span>Ref: {data.meta?.ref || 'N/A'}</span>
                                <span>{data.meta?.version || 'v1.0'}</span>
                            </div>
                        </div>

                        {/* Document Body */}
                        <div className="font-serif text-lg leading-loose text-gray-800 space-y-8">
                            {data.paragraphs.map((paragraph, index) => {
                                // Check if there is a comment for this paragraph
                                const comment = data.comments?.find(c => c.paragraph_index === index);
                                
                                return (
                                    <p key={index} className="relative group">
                                        <span dangerouslySetInnerHTML={{ __html: paragraph }}></span>
                                        {comment && <CommentDot text={comment.message} />}
                                    </p>
                                );
                            })}
                            
                            <div className="mt-16 pt-8 border-t border-gray-100 flex justify-between">
                                <div className="w-1/3 border-t border-gray-300 pt-2">
                                    <p className="text-xs text-gray-400 uppercase tracking-widest">Signed by {data.meta?.parties?.company || '___'}</p>
                                </div>
                                <div className="w-1/3 border-t border-gray-300 pt-2">
                                    <p className="text-xs text-gray-400 uppercase tracking-widest">Signed by {data.meta?.parties?.provider || '___'}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}