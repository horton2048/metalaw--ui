function ResultView({ results, onExport }) {
    if (!results) return null;

    // Use a static map to avoid Tailwind dynamic class issues
    const categoryConfig = {
        critical: { 
            label: 'Critical Risks', 
            color: 'red',
            badgeClass: 'bg-red-100 text-red-800',
            borderClass: 'border-l-red-500',
            bgClass: 'bg-red-50',
            textClass: 'text-red-700',
            titleClass: 'text-red-600'
        },
        legal: { 
            label: 'Legal Exposure', 
            color: 'orange',
            badgeClass: 'bg-orange-100 text-orange-800',
            borderClass: 'border-l-orange-500',
            bgClass: 'bg-orange-50',
            textClass: 'text-orange-700',
            titleClass: 'text-orange-600'
        },
        ambiguity: { 
            label: 'Ambiguities', 
            color: 'yellow',
            badgeClass: 'bg-yellow-100 text-yellow-800',
            borderClass: 'border-l-yellow-500',
            bgClass: 'bg-yellow-50',
            textClass: 'text-yellow-700',
            titleClass: 'text-yellow-600'
        },
        format: { 
            label: 'Format Issues', 
            color: 'blue',
            badgeClass: 'bg-blue-100 text-blue-800',
            borderClass: 'border-l-blue-500',
            bgClass: 'bg-blue-50',
            textClass: 'text-blue-700',
            titleClass: 'text-blue-600'
        }
    };

    const categories = ['critical', 'legal', 'ambiguity', 'format'];

    return (
        <div className="w-full bg-paper pt-32 pb-12 px-6 md:px-12 fade-in" data-name="result-view" data-file="components/ResultView.js">
            
            <div className="max-w-4xl mx-auto">
                {/* Header */}
                <div className="mb-12 text-center">
                    <h2 className="font-serif text-3xl text-main mb-4">Audit Report</h2>
                    <p className="text-gray-400 font-sans text-sm tracking-widest uppercase">
                        AI-Powered Contract Analysis
                    </p>
                </div>

                {/* Categories */}
                <div className="space-y-12">
                    {categories.map((key) => {
                        const items = results[key] || [];
                        if (items.length === 0) return null;

                        const config = categoryConfig[key];

                        return (
                            <div key={key} className="animate-in slide-in-from-bottom-4 duration-700">
                                <div className="flex items-center gap-3 mb-6">
                                    <h3 className={`font-mono text-sm font-bold uppercase tracking-wider ${config.titleClass}`}>
                                        {config.label} ({items.length})
                                    </h3>
                                    <div className="h-px flex-1 bg-gray-200"></div>
                                </div>

                                <div className="grid gap-6">
                                    {items.map((item, idx) => (
                                        <div 
                                            key={idx} 
                                            className={`relative bg-white shadow-sm rounded-lg p-6 hover:shadow-md transition-shadow duration-300 overflow-hidden border-l-4 ${config.borderClass}`}
                                        >
                                            {/* Header */}
                                            <div className="flex items-start justify-between mb-4">
                                                <span className={`px-2 py-1 rounded text-[10px] font-bold tracking-widest uppercase ${config.badgeClass}`}>
                                                    {config.label.split(' ')[0]}
                                                </span>
                                            </div>

                                            {/* Quote */}
                                            <div className="mb-4 pl-4 border-l-2 border-gray-100">
                                                <p className="font-serif italic text-gray-600 text-lg leading-relaxed">
                                                    "{item.quote}"
                                                </p>
                                            </div>

                                            {/* Insight */}
                                            <div className="flex gap-3 items-start">
                                                <div className={`mt-1 w-4 h-4 rounded-full flex items-center justify-center shrink-0 ${config.badgeClass}`}>
                                                    <div className="w-1.5 h-1.5 rounded-full bg-current"></div>
                                                </div>
                                                <p className="text-sm font-sans text-gray-900 leading-relaxed font-medium">
                                                    {item.issue}
                                                </p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Empty State */}
                {Object.values(results).every(arr => arr.length === 0) && (
                    <div className="text-center py-20 bg-white rounded-xl shadow-sm border border-gray-100">
                        <div className="icon-circle-check text-green-500 w-16 h-16 mx-auto mb-4"></div>
                        <h3 className="text-xl font-serif text-gray-900 mb-2">Clean Bill of Health</h3>
                        <p className="text-gray-500">No significant risks were identified in the specified categories.</p>
                    </div>
                )}
            </div>

            <FloatingActionButton isVisible={true} onClick={onExport} />
        </div>
    );
}