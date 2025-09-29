"use client"
import React, { useEffect, useMemo, useRef, useState } from 'react';
import axios from 'axios';

const CreateFood = () => {
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [videoFile, setVideoFile] = useState(null);
    const [videoURL, setVideoURL] = useState('');
    const [fileError, setFileError] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const fileInputRef = useRef(null);

    useEffect(() => {
        if (!videoFile) {
            setVideoURL('');
            return;
        }
        const url = URL.createObjectURL(videoFile);
        setVideoURL(url);
        return () => URL.revokeObjectURL(url);
    }, [videoFile]);

    const handleFileChange = (file) => {
        if (!file) {
            setVideoFile(null);
            setFileError('');
            return;
        }
        if (!file.type.startsWith('video/')) {
            setFileError('Please select a valid video file (MP4, WebM, MOV).');
            return;
        }
        if (file.size > 100 * 1024 * 1024) {
             setFileError('File is too large. Please select a video under 100MB.');
             return;
        }
        setFileError('');
        setVideoFile(file);
    };

    const onFileInputChange = (e) => handleFileChange(e.target.files?.[0]);
    const onDrop = (e) => {
        e.preventDefault();
        handleFileChange(e.dataTransfer?.files?.[0]);
    };
    const onDragOver = (e) => e.preventDefault();
    const openFileDialog = () => fileInputRef.current?.click();

    const onSubmit = async (e) => {
        e.preventDefault();
        
        // This validation is correct and runs first
        if (isSubmitting || !name.trim() || !videoFile) {
            console.log("Submission stopped by validation check.");
            return;
        }
        
        setIsSubmitting(true);
        const formData = new FormData();
        formData.append('name', name);
        formData.append('description', description);
        formData.append('video', videoFile);

        // --- CORRECT WAY TO LOG FORMDATA ---
        // You cannot just console.log(formData). You must iterate through it.
        console.log("--- Inspecting FormData Content ---");
        for (let [key, value] of formData.entries()) {
            console.log(`${key}:`, value);
        }
        console.log("---------------------------------");
        // --- END OF LOGGING ---

        try {
            console.log("Attempting to send request to backend...");
            const response = await axios.post("http://localhost:3001/api/food/create", formData, {
                withCredentials: true,
            });
            console.log('Food created successfully:', response.data);
            window.location.href = "/general/partner";
        } catch (error) {
            console.error('Error creating food:', error);
            setFileError('There was an error uploading your video. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    const isDisabled = useMemo(() => !name.trim() || !videoFile || isSubmitting, [name, videoFile, isSubmitting]);

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-black flex items-start justify-center p-4 sm:p-6">
            <div className="w-full max-w-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl shadow-md p-6 sm:p-8 flex flex-col gap-6">
                <header className="grid gap-1">
                    <h1 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">Create Food</h1>
                    <p className="text-sm sm:text-base text-gray-500 dark:text-gray-400">Upload a short video, give it a name, and add a description.</p>
                </header>

                <form className="grid gap-6" onSubmit={onSubmit} noValidate>
                    {/* --- File Uploader --- */}
                    <div className="grid gap-2">
                        <label htmlFor="foodVideo" className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">Food Video</label>
                        <input id="foodVideo" ref={fileInputRef} className="sr-only" type="file" accept="video/*" onChange={onFileInputChange} />
                        
                        <div role="button" tabIndex={0}
                            className="border-2 border-dashed border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-800/50 rounded-lg p-6 cursor-pointer select-none transition-colors hover:border-blue-500 hover:bg-gray-100 dark:hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-gray-900 focus:ring-blue-500"
                            onClick={openFileDialog} onKeyDown={(e) => { if (e.key === 'Enter') openFileDialog(); }} onDrop={onDrop} onDragOver={onDragOver}>
                            <div className="grid place-items-center text-center gap-2 text-gray-500 dark:text-gray-400">
                                <svg className="w-8 h-8 text-blue-500" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M10.8 3.2a1 1 0 0 1 .4-.08h1.6a1 1 0 0 1 1 1v1.6h1.6a1 1 0 0 1 1 1v1.6h1.6a1 1 0 0 1 1 1v7.2a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V6.4a1 1 0 0 1 1-1h1.6V3.2a1 1 0 0 1 1-1h1.6a1 1 0 0 1 .6.2z" stroke="currentColor" strokeWidth="1.5" /><path d="M9 12.75v-1.5c0-.62.67-1 1.2-.68l4.24 2.45c.53.3.53 1.05 0 1.35L10.2 16.82c-.53.31-1.2-.06-1.2-.68v-1.5" fill="currentColor" /></svg>
                                <div className="text-gray-800 dark:text-gray-200"><strong className="font-semibold text-blue-500">Tap to upload</strong> or drag and drop</div>
                                <div className="text-xs">MP4, WebM, MOV • Up to 100MB</div>
                            </div>
                        </div>

                        {fileError && <p className="text-sm text-red-500" role="alert">{fileError}</p>}

                        {videoFile && (
                            <div className="mt-2 flex items-center gap-3 p-2.5 rounded-lg w-full bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
                                <svg className="w-5 h-5 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M9 12.75v-1.5c0-.62.67-1 1.2-.68l4.24 2.45c.53.3.53 1.05 0 1.35L10.2 16.82c-.53.31-1.2-.06-1.2-.68v-1.5" /></svg>
                                <span className="font-semibold text-sm truncate text-gray-800 dark:text-gray-200">{videoFile.name}</span>
                                <span className="text-xs text-gray-500 dark:text-gray-400 ml-auto flex-shrink-0">{(videoFile.size / 1024 / 1024).toFixed(1)} MB</span>
                                <div className="flex items-center gap-1">
                                    <button type="button" className="text-xs font-bold text-blue-500 hover:underline" onClick={openFileDialog}>Change</button>
                                    <button type="button" className="text-xs font-bold text-red-500 hover:underline" onClick={() => handleFileChange(null)}>Remove</button>
                                </div>
                            </div>
                        )}
                    </div>
                    
                    {videoURL && (
                        <div className="w-full rounded-lg overflow-hidden border border-dashed border-gray-300 dark:border-gray-600 bg-black">
                            <video className="w-full max-h-64 block object-contain" src={videoURL} controls playsInline preload="metadata" />
                        </div>
                    )}
                    
                    {/* --- Text Inputs --- */}
                    <div className="grid gap-2">
                        <label htmlFor="foodName" className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">Name</label>
                        <input id="foodName" type="text" placeholder="e.g., Spicy Paneer Wrap" value={name} onChange={(e) => setName(e.target.value)} required
                               className="w-full border border-gray-300 dark:border-gray-600 bg-gray-100 dark:bg-gray-800 py-2 px-3 rounded-md outline-none text-gray-900 dark:text-gray-100 transition-all focus:border-blue-500 focus:ring-2 focus:ring-blue-500/50 focus:bg-white dark:focus:bg-gray-900" />
                    </div>

                    <div className="grid gap-2">
                        <label htmlFor="foodDesc" className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">Description</label>
                        <textarea id="foodDesc" rows={4} placeholder="Write a short description: ingredients, taste, spice level, etc." value={description} onChange={(e) => setDescription(e.target.value)}
                                  className="w-full border border-gray-300 dark:border-gray-600 bg-gray-100 dark:bg-gray-800 py-2 px-3 rounded-md outline-none text-gray-900 dark:text-gray-100 transition-all resize-y min-h-[96px] focus:border-blue-500 focus:ring-2 focus:ring-blue-500/50 focus:bg-white dark:focus:bg-gray-900" />
                    </div>

                    <div className="flex">
                        <button type="submit" disabled={isDisabled}
                                className="bg-blue-600 text-white rounded-md py-2.5 px-5 font-bold tracking-wide cursor-pointer transition-all hover:bg-blue-700 active:translate-y-px disabled:opacity-60 disabled:cursor-not-allowed">
                            {isSubmitting ? 'Uploading...' : 'Save Food'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default CreateFood;

