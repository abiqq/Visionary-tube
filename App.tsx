
import React, { useState, useEffect, useCallback } from 'react';
import SearchBar from './components/SearchBar';
import VideoCard from './components/VideoCard';
import VideoPlayer from './components/VideoPlayer';
import ImageGenerator from './components/ImageGenerator';
import { fetchVideos } from './services/youtubeService';
import { YouTubeVideo } from './types';

type AppTab = 'youtube' | 'image-generator';

const Loader: React.FC = () => (
    <div className="flex items-center justify-center p-10">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-primary"></div>
    </div>
);

const App: React.FC = () => {
    const [videos, setVideos] = useState<YouTubeVideo[]>([]);
    const [selectedVideo, setSelectedVideo] = useState<YouTubeVideo | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [searchTerm, setSearchTerm] = useState('React vs Vue in 2024');
    const [activeTab, setActiveTab] = useState<AppTab>('youtube');

    const loadVideos = useCallback(async (query: string) => {
        setIsLoading(true);
        setError(null);
        try {
            const videoData = await fetchVideos(query);
            if(videoData.length === 0) {
                 setError('No videos found. Try a different search.');
            }
            setVideos(videoData);
        } catch (err) {
            setError('Failed to load videos. Please check the API key and your connection.');
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        loadVideos(searchTerm);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const handleSearch = (query: string) => {
        setSearchTerm(query);
        loadVideos(query);
    };

    const renderYoutubeClient = () => (
        <>
            <div className="p-4 md:p-8">
                <SearchBar onSearch={handleSearch} isLoading={isLoading} initialQuery={searchTerm} />
            </div>

            <main className="flex-grow p-4 md:p-8">
                {isLoading && <Loader />}
                {error && <p className="text-center text-red-400">{error}</p>}
                {!isLoading && !error && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {videos.map((video) => (
                            <VideoCard key={video.id} video={video} onSelect={setSelectedVideo} />
                        ))}
                    </div>
                )}
            </main>
        </>
    );
    
    const TabButton: React.FC<{tab: AppTab; label: string}> = ({tab, label}) => (
        <button
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 text-sm md:text-base font-semibold rounded-t-lg transition-colors duration-300 ${activeTab === tab ? 'bg-brand-surface text-brand-primary border-b-2 border-brand-primary' : 'text-brand-text-secondary hover:text-brand-text'}`}
        >
            {label}
        </button>
    );

    return (
        <div className="min-h-screen bg-brand-bg flex flex-col">
            <header className="sticky top-0 bg-brand-bg/80 backdrop-blur-md z-40 shadow-lg">
                <div className="container mx-auto px-4 md:px-8 flex flex-col items-center">
                    <div className="flex items-center justify-between w-full pt-4">
                        <h1 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-brand-primary to-brand-secondary bg-clip-text text-transparent">
                            Visionary Tube
                        </h1>
                    </div>
                     <div className="w-full mt-4 flex justify-center border-b border-gray-700">
                        <TabButton tab="youtube" label="Video Explorer" />
                        <TabButton tab="image-generator" label="AI Image Studio" />
                    </div>
                </div>
            </header>

            {activeTab === 'youtube' && renderYoutubeClient()}
            {activeTab === 'image-generator' && <ImageGenerator />}
            
            {selectedVideo && <VideoPlayer video={selectedVideo} onClose={() => setSelectedVideo(null)} />}
        </div>
    );
};

export default App;
