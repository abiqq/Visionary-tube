
import React from 'react';
import { YouTubeVideo } from '../types';

interface VideoCardProps {
    video: YouTubeVideo;
    onSelect: (video: YouTubeVideo) => void;
}

const PlayIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
    </svg>
);

const StatIcon: React.FC<{ path: string }> = ({ path }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1.5 text-brand-text-secondary" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d={path} clipRule="evenodd" />
    </svg>
);

const VideoCard: React.FC<VideoCardProps> = ({ video, onSelect }) => {
    return (
        <div
            className="group relative cursor-pointer bg-brand-surface rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 animate-fade-in"
            onClick={() => onSelect(video)}
        >
            <div className="relative">
                <img src={video.thumbnailUrl} alt={video.title} className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-105" />
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 flex items-center justify-center transition-all duration-300">
                    <div className="text-white opacity-0 group-hover:opacity-100 transform scale-75 group-hover:scale-100 transition-all duration-300">
                        <PlayIcon />
                    </div>
                </div>
            </div>
            <div className="p-4">
                <h3 className="text-md font-bold text-brand-text truncate" title={video.title}>{video.title}</h3>
                <p className="text-sm text-brand-text-secondary mt-1">{video.channelTitle}</p>
                <div className="flex flex-wrap text-xs text-brand-text-secondary mt-2 items-center">
                    <span className="flex items-center mr-3"><StatIcon path="M10 12a2 2 0 100-4 2 2 0 000 4z" /><StatIcon path="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.022 7-9.542 7S1.732 14.057.458 10z" /> {video.viewCount} views</span>
                    <span className="flex items-center"><StatIcon path="M2 10.5a1.5 1.5 0 113 0v6a1.5 1.5 0 01-3 0v-6zM6 10.333v5.43a2 2 0 001.106 1.79l.05.025A4 4 0 008.943 18h5.416a2 2 0 001.962-1.608l1.2-6A2 2 0 0015.56 8H12V4a2 2 0 00-2-2 1 1 0 00-1 1v.667a4 4 0 01-.8 2.4L6.8 7.933a4 4 0 00-.865 2.4z" /> {video.likeCount}</span>
                </div>
            </div>
        </div>
    );
};


export default VideoCard;
