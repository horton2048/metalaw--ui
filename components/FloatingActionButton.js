function FloatingActionButton({ isVisible, onClick }) {
    return (
        <button 
            className={`fixed bottom-8 right-8 bg-white border border-gray-200 text-main px-6 py-3 rounded-full shadow-sm hover:shadow-md transition-all duration-500 flex items-center gap-2 group z-40
            ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'}`}
            onClick={onClick}
            data-name="fab"
            data-file="components/FloatingActionButton.js"
        >
            <span className="text-sm font-medium">Export</span>
            <div className="icon-arrow-up-right w-4 h-4 text-gray-400 group-hover:text-accent transition-colors duration-300"></div>
        </button>
    );
}