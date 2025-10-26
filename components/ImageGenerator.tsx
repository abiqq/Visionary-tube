
import React, { useState } from 'react';
import { generateImage } from '../services/geminiService';
import { ASPECT_RATIOS } from '../constants';
import { AspectRatio } from '../types';

const Loader: React.FC = () => (
    <div className="flex flex-col items-center justify-center space-y-2">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-primary"></div>
        <p className="text-brand-text-secondary">Conjuring pixels...</p>
    </div>
);


const ImageGenerator: React.FC = () => {
    const [prompt, setPrompt] = useState<string>('A photorealistic image of a futuristic city skyline at dusk, with flying vehicles and neon lights.');
    const [aspectRatio, setAspectRatio] = useState<AspectRatio>('16:9');
    const [generatedImage, setGeneratedImage] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const handleGenerate = async () => {
        if (!prompt.trim()) {
            setError('Please enter a prompt.');
            return;
        }
        setIsLoading(true);
        setError(null);
        setGeneratedImage(null);
        try {
            const imageUrl = await generateImage(prompt, aspectRatio);
            setGeneratedImage(imageUrl);
        } catch (err: any) {
            setError(err.message || 'An unknown error occurred.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="w-full max-w-5xl mx-auto p-4 md:p-8 animate-fade-in">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Controls */}
                <div className="flex flex-col space-y-6">
                    <div>
                        <label htmlFor="prompt" className="block text-lg font-medium text-brand-text-secondary mb-2">Your Vision</label>
                        <textarea
                            id="prompt"
                            rows={5}
                            value={prompt}
                            onChange={(e) => setPrompt(e.target.value)}
                            placeholder="e.g., A majestic lion wearing a crown in a pop art style"
                            className="w-full p-3 bg-brand-surface border-2 border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-secondary transition-all text-brand-text"
                        />
                    </div>

                    <div>
                        <label className="block text-lg font-medium text-brand-text-secondary mb-2">Canvas Shape</label>
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                            {ASPECT_RATIOS.map(({ label, value }) => (
                                <button
                                    key={value}
                                    onClick={() => setAspectRatio(value)}
                                    className={`px-4 py-2 text-center rounded-lg border-2 transition-all ${aspectRatio === value ? 'bg-brand-primary border-brand-primary text-white font-bold' : 'bg-brand-surface border-gray-600 hover:border-brand-primary'}`}
                                >
                                    {label}
                                </button>
                            ))}
                        </div>
                    </div>
                    
                    <button
                        onClick={handleGenerate}
                        disabled={isLoading}
                        className="w-full py-4 text-xl font-bold bg-gradient-to-r from-brand-primary to-brand-secondary text-white rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                    >
                        {isLoading ? 'Generating...' : 'Create Masterpiece'}
                    </button>

                    {error && <p className="text-red-400 text-center">{error}</p>}
                </div>

                {/* Image Display */}
                <div className="bg-brand-surface rounded-lg flex items-center justify-center min-h-[300px] lg:min-h-0 p-4 border border-gray-700">
                    {isLoading ? (
                        <Loader />
                    ) : generatedImage ? (
                        <img src={generatedImage} alt="Generated art" className="max-w-full max-h-full object-contain rounded-md animate-fade-in" />
                    ) : (
                        <div className="text-center text-brand-text-secondary">
                             <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                            <p className="mt-2">Your generated image will appear here.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ImageGenerator;
