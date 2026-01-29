
import React, { useState } from 'react';
import { Upload, FileText, CheckCircle2, AlertCircle, Loader2, FileType } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';

const UploadSection = ({ onAnalysisComplete }) => {
    const [file, setFile] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [dragActive, setDragActive] = useState(false);

    const handleDrag = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true);
        } else if (e.type === "dragleave") {
            setDragActive(false);
        }
    };

    const processFile = async (selectedFile) => {
        if (!selectedFile) return;

        // Validation
        const validTypes = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'application/msword'];
        if (!validTypes.includes(selectedFile.type)) {
            setError("Please upload a valid PDF or DOCX file.");
            return;
        }

        if (selectedFile.size > 5 * 1024 * 1024) { // 5MB limit
            setError("File size exceeds 5MB limit.");
            return;
        }

        setFile(selectedFile);
        setError(null);
        setLoading(true);

        const formData = new FormData();
        formData.append("file", selectedFile);

        try {
            // 1. Upload
            const uploadRes = await axios.post('http://localhost:8000/upload-resume', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });

            // 2. Analyze
            const analysisRes = await axios.post('http://localhost:8000/analyze-resume', {
                resume_text: uploadRes.data.extracted_text
            });

            // Artificial delay to show the loader animation (makes it feel more robust)
            setTimeout(() => {
                onAnalysisComplete(analysisRes.data);
                setLoading(false);
            }, 1500);

        } catch (err) {
            console.error(err);
            setError("Failed to process resume. Please try again.");
            setLoading(false);
            setFile(null);
        }
    };

    const handleDrop = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            processFile(e.dataTransfer.files[0]);
        }
    };

    const handleChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            processFile(e.target.files[0]);
        }
    };

    return (
        <div className="w-full max-w-4xl mx-auto">
            <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 overflow-hidden border border-slate-100">
                <div className="p-8 md:p-12 text-center border-b border-slate-50 bg-gradient-to-b from-white to-slate-50/30">
                    <h2 className="text-3xl font-bold text-slate-900 mb-3 font-sans">
                        Drag & Drop or Upload
                    </h2>
                    <p className="text-slate-500 font-body">
                        The first step to your dream job starts with a single scan.
                    </p>
                </div>

                <div className="p-8 md:p-12 bg-white">
                    <div
                        className={`
                            relative group cursor-pointer transition-all duration-300 ease-out
                            rounded-2xl border-2 border-dashed h-64 flex flex-col items-center justify-center
                            ${dragActive
                                ? 'border-primary-500 bg-primary-50 scale-[1.01]'
                                : 'border-slate-200 hover:border-primary-400 hover:bg-slate-50/50'
                            }
                        `}
                        onDragEnter={handleDrag}
                        onDragLeave={handleDrag}
                        onDragOver={handleDrag}
                        onDrop={handleDrop}
                        onClick={() => !loading && document.getElementById('file-upload').click()}
                    >
                        <input
                            id="file-upload"
                            type="file"
                            className="hidden"
                            onChange={handleChange}
                            accept=".pdf,.docx,.doc"
                            disabled={loading}
                        />

                        <AnimatePresence mode='wait'>
                            {loading ? (
                                <motion.div
                                    key="loading"
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    className="flex flex-col items-center gap-4"
                                >
                                    <div className="relative">
                                        <div className="w-16 h-16 rounded-full border-4 border-primary-100 border-t-primary-600 animate-spin"></div>
                                        <div className="absolute inset-0 flex items-center justify-center">
                                            <Loader2 size={24} className="text-primary-600 animate-pulse" />
                                        </div>
                                    </div>
                                    <div className="text-center">
                                        <p className="text-lg font-semibold text-slate-800">Analyzing Resume...</p>
                                        <p className="text-sm text-slate-400">Extracting skills & experience</p>
                                    </div>
                                </motion.div>
                            ) : file ? (
                                <motion.div
                                    key="success"
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="text-center"
                                >
                                    <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                                        <CheckCircle2 size={32} />
                                    </div>
                                    <p className="font-semibold text-slate-900 text-lg mb-1">{file.name}</p>
                                    <p className="text-sm text-slate-400">Upload Complete</p>
                                </motion.div>
                            ) : (
                                <motion.div
                                    key="default"
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    className="flex flex-col items-center gap-4 group-hover:-translate-y-1 transition-transform duration-300"
                                >
                                    <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mb-2 group-hover:bg-primary-50 transition-colors">
                                        <Upload className="w-8 h-8 text-slate-400 group-hover:text-primary-600 transition-colors" />
                                    </div>
                                    <div className="text-center space-y-1">
                                        <p className="text-lg font-semibold text-slate-700 group-hover:text-primary-700 transition-colors">
                                            Click to upload document
                                        </p>
                                        <p className="text-sm text-slate-400">or drag and drop PDF/DOCX (Max 5MB)</p>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    {error && (
                        <div className="mt-6 p-4 bg-red-50 border border-red-100 rounded-xl flex items-center gap-3 text-red-700 animate-shake">
                            <AlertCircle size={20} />
                            <p className="font-medium text-sm">{error}</p>
                        </div>
                    )}
                </div>

                {/* Footer of the card */}
                <div className="bg-slate-50 px-8 py-4 border-t border-slate-100 flex justify-between items-center text-xs text-slate-400 font-mono">
                    <span className="flex items-center gap-2">
                        <FileType size={14} /> Supported Formats: PDF, DOCX
                    </span>
                    <span>Secure Encryption</span>
                </div>
            </div>
        </div>
    );
};

export default UploadSection;
