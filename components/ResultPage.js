function ResultPage({ results, onExport, viewerData, status, texts, actionTexts }) {
    const [activeTab, setActiveTab] = React.useState('report'); // 'report' | 'document'

    if (!results) return null;

    // Categories Configuration
    const categoryConfig = [
        { 
            key: 'critical', 
            label: texts.categories.critical, 
            headerColor: 'text-red-600',
            borderColor: 'border-red-500', 
            badgeBg: 'bg-red-100', 
            badgeText: 'text-red-700' 
        },
        { 
            key: 'legal', 
            label: texts.categories.legal, 
            headerColor: 'text-orange-600',
            borderColor: 'border-orange-500', 
            badgeBg: 'bg-orange-100', 
            badgeText: 'text-orange-800' 
        },
        { 
            key: 'ambiguity', 
            label: texts.categories.ambiguity, 
            headerColor: 'text-yellow-600',
            borderColor: 'border-yellow-500', 
            badgeBg: 'bg-yellow-100', 
            badgeText: 'text-yellow-800' 
        },
        { 
            key: 'format', 
            label: texts.categories.format, 
            headerColor: 'text-blue-600',
            borderColor: 'border-blue-500', 
            badgeBg: 'bg-blue-100', 
            badgeText: 'text-blue-800' 
        }
    ];

    return (
        <React.Fragment>
            {/* Scrollable Content Container */}
            <div className="w-full min-h-screen bg-[#F9F9F9] pt-24 pb-32 px-4 md:px-8 animate-in fade-in slide-in-from-bottom-4 duration-700 fill-mode-forwards" data-name="result-page" data-file="components/ResultPage.js">
                
                <div className="max-w-4xl mx-auto">
                    {/* 1. Header Section */}
                    <div className="text-center mb-10">
                        <h1 className="font-serif text-4xl text-gray-900 mb-3 tracking-tight">
                            {texts.title}
                        </h1>
                        <p className="font-sans text-xs font-medium text-gray-400 uppercase tracking-[0.2em]">
                            {texts.subtitle}
                        </p>
                    </div>

                    {/* 2. Tab Navigation */}
                    <div className="flex justify-center mb-12">
                        <div className="bg-white p-1 rounded-full shadow-sm border border-gray-200 flex items-center">
                            <button 
                                onClick={() => setActiveTab('report')}
                                className={`
                                    px-6 py-2 rounded-full text-sm font-medium transition-all duration-300
                                    ${activeTab === 'report' 
                                        ? 'bg-black text-white shadow-md' 
                                        : 'text-gray-500 hover:text-gray-900'}
                                `}
                            >
                                {texts.tabs.report}
                            </button>
                            <button 
                                onClick={() => setActiveTab('document')}
                                className={`
                                    px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 flex items-center gap-2
                                    ${activeTab === 'document' 
                                        ? 'bg-black text-white shadow-md' 
                                        : 'text-gray-500 hover:text-gray-900'}
                                `}
                            >
                                <span>{texts.tabs.document}</span>
                                {viewerData && viewerData.comments && (
                                    <span className={`
                                        text-[10px] px-1.5 py-0.5 rounded-full 
                                        ${activeTab === 'document' ? 'bg-white/20 text-white' : 'bg-gray-100 text-gray-600'}
                                    `}>
                                        {viewerData.comments.length}
                                    </span>
                                )}
                            </button>
                        </div>
                    </div>

                    {/* 3. Content Area */}
                    <div className="min-h-[400px]">
                        {/* TAB 1: Report View */}
                        {activeTab === 'report' && (
                            <div className="space-y-12 animate-in fade-in slide-in-from-bottom-2 duration-500">
                                {/* Risk Cards Grouped by Category */}
                                <div className="space-y-12">
                                    {categoryConfig.map((cat) => {
                                        const items = results[cat.key] || [];
                                        if (items.length === 0) return null;

                                        return (
                                            <div key={cat.key} className="space-y-6">
                                                {/* Section Header */}
                                                <div className="flex items-center gap-4">
                                                    <h2 className={`font-sans text-sm font-bold uppercase tracking-widest ${cat.headerColor}`}>
                                                        {cat.label.toUpperCase()} ({items.length})
                                                    </h2>
                                                    <div className="h-px flex-1 bg-gray-200/80"></div>
                                                </div>

                                                {/* Cards Grid */}
                                                <div className="grid gap-6">
                                                    {items.map((item, idx) => (
                                                        <div 
                                                            key={idx} 
                                                            className={`
                                                                relative bg-white shadow-sm hover:shadow-md transition-all duration-300
                                                                rounded-lg p-6 border-l-4 overflow-hidden
                                                                ${cat.borderColor}
                                                            `}
                                                        >
                                                            {/* Top Row: Badge */}
                                                            <div className="mb-4">
                                                                <span className={`
                                                                    inline-flex items-center px-2.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wide
                                                                    ${cat.badgeBg} ${cat.badgeText}
                                                                `}>
                                                                    {cat.label.split(' ')[0]}
                                                                </span>
                                                            </div>

                                                            {/* Quote */}
                                                            <div className="mb-4 pl-4 border-l-2 border-gray-100">
                                                                <p className="font-serif italic text-gray-600 text-lg leading-relaxed">
                                                                    "{item.quote}"
                                                                </p>
                                                            </div>

                                                            {/* Insight */}
                                                            <div className="flex items-start gap-3">
                                                                <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gray-400 shrink-0"></div>
                                                                <p className="font-sans text-sm text-gray-800 leading-relaxed">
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
                                {Object.values(results).every(arr => (!arr || arr.length === 0)) && (
                                    <div className="text-center py-24 bg-white rounded-xl shadow-sm border border-gray-100">
                                        <div className="icon-shield-check text-green-500 text-5xl mx-auto mb-4"></div>
                                        <h3 className="font-serif text-xl text-gray-900 mb-2">{texts.cleanTitle}</h3>
                                        <p className="text-gray-500 font-sans text-sm">{texts.cleanDesc}</p>
                                    </div>
                                )}
                            </div>
                        )}

                        {/* TAB 2: Document Preview */}
                        {activeTab === 'document' && viewerData && (
                            <div className="animate-in fade-in zoom-in-95 duration-500">
                                <div className="bg-white shadow-md rounded-sm min-h-[29.7cm] p-12 md:p-16 relative">
                                    {/* Paper Texture Effect */}
                                    <div className="absolute inset-0 pointer-events-none opacity-[0.03]" style={{backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29 22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm57-13c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-9-21c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM60 91c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM12 60c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z' fill='%23000000' fill-opacity='0.4' fill-rule='evenodd'/%3E%3C/svg%3E")`}}></div>

                                    <DocumentViewer 
                                        status={status}
                                        data={viewerData}
                                        isReady={true}
                                    />
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* 3. Floating Export Button (Bottom Right, Black Pill) */}
            {/* Moved outside the animated container to prevent 'fixed' from breaking due to parent transforms */}
            <div className="fixed bottom-8 right-8 z-50 animate-in slide-in-from-bottom-8 duration-1000 delay-300 fill-mode-forwards">
                <button 
                    onClick={onExport}
                    className="
                        group flex items-center gap-3 px-6 py-3.5 
                        bg-[#1a1a1a] text-white rounded-full shadow-2xl hover:shadow-[0_20px_40px_-10px_rgba(0,0,0,0.4)] 
                        hover:bg-black hover:-translate-y-1 hover:scale-105
                        transition-all duration-300 border border-gray-800
                    "
                >
                    <div className="flex flex-col items-start mr-1">
                        <span className="text-sm font-bold tracking-wide">{actionTexts.export}</span>
                        <span className="text-[10px] text-gray-400 font-normal">{actionTexts.exportSub}</span>
                    </div>
                    <div className="w-px h-6 bg-gray-700 mx-1"></div>
                    <div className="icon-download w-5 h-5 text-white group-hover:text-accent transition-colors"></div>
                </button>
            </div>
        </React.Fragment>
    );
}