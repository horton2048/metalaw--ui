function CommentDot({ text }) {
    const [isHovered, setIsHovered] = React.useState(false);

    return (
        <span 
            className="inline-block relative align-middle ml-2 -mt-1 h-6 w-6 z-10"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            data-name="comment-dot"
            data-file="components/CommentDot.js"
        >
            {/* The Dot */}
            <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[6px] h-[6px] rounded-full bg-accent cursor-pointer pulse-dot"></span>

            {/* The Tooltip Card - Changed from div to span to be valid inside <p> */}
            <span 
                className={`absolute left-6 top-0 w-64 bg-white p-5 text-left pointer-events-none transition-all duration-300 ease-out origin-top-left shadow-lg
                ${isHovered ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-2 scale-95'}`}
            >
                {/* Header - Changed to span with block display */}
                <span className="block text-xs font-medium text-accent uppercase tracking-wider mb-2">AI Insight</span>
                {/* Body - Changed to span with block display */}
                <span className="block text-sm text-gray-600 font-sans leading-relaxed">
                    {text}
                </span>
            </span>
        </span>
    );
}