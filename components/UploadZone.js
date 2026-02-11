function UploadZone({ onFileSelect, selectedFile, texts }) {
    const [isDragOver, setIsDragOver] = React.useState(false);
    const fileInputRef = React.useRef(null);

    const handleDragOver = (e) => {
        e.preventDefault();
        setIsDragOver(true);
    };

    const handleDragLeave = (e) => {
        e.preventDefault();
        setIsDragOver(false);
    };

    const handleDrop = (e) => {
        e.preventDefault();
        setIsDragOver(false);
        const files = e.dataTransfer.files;
        if (files && files.length > 0) {
            validateAndSelect(files[0]);
        }
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            validateAndSelect(file);
        }
    };

    const validateAndSelect = (file) => {
        if (file.name.endsWith('.docx')) {
            onFileSelect(file);
        } else {
            alert("Please upload a .docx file");
        }
    };

    return (
        <div 
            className={`
                relative bg-white w-full aspect-[2/1] md:aspect-[2.5/1] rounded-2xl 
                flex flex-col items-center justify-center text-center cursor-pointer 
                transition-all duration-500 ease-out group overflow-hidden
                ${isDragOver ? 'scale-[1.02] shadow-[0_30px_60px_-15px_rgba(243,91,4,0.15)] ring-1 ring-[#F35B04]/20' : 'shadow-[0_20px_40px_-12px_rgba(0,0,0,0.06)] hover:scale-[1.005] hover:shadow-[0_25px_50px_-12px_rgba(0,0,0,0.08)]'}
            `}
            onClick={() => fileInputRef.current.click()}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            data-name="upload-zone"
            data-file="components/UploadZone.js"
        >
            <input 
                type="file" 
                ref={fileInputRef} 
                className="hidden" 
                accept=".docx"
                onChange={handleFileChange}
            />

            {/* Decorative "Paper" Texture/Gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-white via-[#fafafa] to-[#f5f5f5] opacity-50 pointer-events-none"></div>

            {selectedFile ? (
                 <div className="z-10 flex flex-col items-center animate-in fade-in zoom-in duration-300">
                    <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mb-4">
                        <div className="icon-file-check text-green-600 text-2xl"></div>
                    </div>
                    <h3 className="font-serif text-2xl text-gray-800 mb-2">{selectedFile.name}</h3>
                    <p className="text-sm text-gray-400">{texts.change}</p>
                </div>
            ) : (
                <div className="z-10 flex flex-col items-center transition-transform duration-500 group-hover:-translate-y-1">
                    <div className="mb-6 p-4 bg-gray-50 rounded-full group-hover:bg-orange-50 transition-colors duration-500">
                        <div className="icon-file-up text-gray-400 group-hover:text-[#F35B04] text-3xl transition-colors duration-500"></div>
                    </div>
                    <h2 className="font-serif text-4xl text-[#1a1a1a] mb-3 tracking-tight">
                        {texts.title}
                    </h2>
                    <p className="text-sm text-gray-400 font-sans tracking-wide">
                        {texts.subtitle}
                    </p>
                </div>
            )}
            
            {/* Subtle corner accent */}
            <div className="absolute top-0 right-0 p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="icon-arrow-up-right text-gray-300 w-5 h-5"></div>
            </div>
        </div>
    );
}