
import React, { useEffect, useState } from 'react';
import { YouTubeVideo, YouTubeComment } from '../types';
import { fetchComments } from '../services/youtubeService';

interface VideoPlayerProps {
    video: YouTubeVideo;
    onClose: () => void;
}

const timeAgo = (dateString: string): string => {
    const date = new Date(dateString);
    const now = new Date();
    const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);
    
    let interval = seconds / 31536000;
    if (interval > 1) {
        const years = Math.floor(interval);
        return `${years} year${years > 1 ? 's' : ''} ago`;
    }
    interval = seconds / 2592000;
    if (interval > 1) {
        const months = Math.floor(interval);
        return `${months} month${months > 1 ? 's' : ''} ago`;
    }
    interval = seconds / 86400;
    if (interval > 1) {
        const days = Math.floor(interval);
        return `${days} day${days > 1 ? 's' : ''} ago`;
    }
    interval = seconds / 3600;
    if (interval > 1) {
        const hours = Math.floor(interval);
        return `${hours} hour${hours > 1 ? 's' : ''} ago`;
    }
    interval = seconds / 60;
    if (interval > 1) {
        const minutes = Math.floor(interval);
        return `${minutes} minute${minutes > 1 ? 's' : ''} ago`;
    }
    const roundedSeconds = Math.floor(seconds);
    return `${roundedSeconds} second${roundedSeconds !== 1 ? 's' : ''} ago`;
};

const LikeIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1 text-brand-text-secondary" viewBox="0 0 20 20" fill="currentColor">
        <path d="M2 10.5a1.5 1.5 0 113 0v6a1.5 1.5 0 01-3 0v-6zM6 10.333v5.43a2 2 0 001.106 1.79l.05.025A4 4 0 008.943 18h5.416a2 2 0 001.962-1.608l1.2-6A2 2 0 0015.56 8H12V4a2 2 0 00-2-2 1 1 0 00-1 1v.667a4 4 0 01-.8 2.4L6.8 7.933a4 4 0 00-.865 2.4z" />
    </svg>
);

const VideoPlayer: React.FC<VideoPlayerProps> = ({ video, onClose }) => {
    const [comments, setComments] = useState<YouTubeComment[]>([]);
    const [isLoadingComments, setIsLoadingComments] = useState<boolean>(true);
    const [commentError, setCommentError] = useState<string | null>(null);

    useEffect(() => {
        const loadComments = async () => {
            if (!video) return;
            setIsLoadingComments(true);
            setCommentError(null);
            setComments([]); // Clear previous comments
            try {
                const fetchedComments = await fetchComments(video.id);
                setComments(fetchedComments);
            } catch (error) {
                setCommentError("Could not load comments for this video.");
                console.error(error);
            } finally {
                setIsLoadingComments(false);
            }
        };

        loadComments();
    }, [video]);

    return (
        <div className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center animate-fade-in" onClick={onClose}>
            <div className="relative w-full max-w-6xl h-[90vh] bg-brand-surface rounded-lg shadow-2xl overflow-hidden animate-slide-in flex flex-col lg:flex-row" onClick={(e) => e.stopPropagation()}>
                
                {/* Close Button */}
                <div className="absolute top-2 right-3 z-20">
                    <button onClick={onClose} className="text-white bg-black bg-opacity-50 rounded-full p-2 hover:bg-opacity-75 transition-colors">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                {/* Left side: Video & Details */}
                <div className="w-full lg:w-[65%] flex flex-col h-full">
                    <div className="relative w-full bg-black flex-shrink-0" style={{ paddingBottom: '56.25%' }}> {/* 16:9 Aspect Ratio */}
                        <iframe
                            src={`https://www.youtube-nocookie.com/embed/${video.id}`}
                            title={video.title}
                            frameBorder="0"
                            allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            allowFullScreen
                            className="absolute top-0 left-0 w-full h-full"
                        ></iframe>
                    </div>
                    <div className="p-6 overflow-y-auto">
                        <h2 className="text-2xl font-bold text-brand-text">{video.title}</h2>
                        <div className="flex items-center justify-between mt-4 text-brand-text-secondary">
                            <p className="text-lg font-semibold text-brand-text">{video.channelTitle}</p>
                            <span className="text-sm bg-brand-bg px-2 py-1 rounded">{video.subscriberCount} Subscribers</span>
                        </div>
                        <div className="flex space-x-6 mt-2 text-brand-text-secondary">
                            <span>{video.viewCount} views</span>
                            <span>{video.likeCount} likes</span>
                        </div>
                        <p className="mt-4 text-brand-text whitespace-pre-wrap">{video.description}</p>
                    </div>
                </div>

                {/* Right side: Comments */}
                <div className="w-full lg:w-[35%] flex flex-col bg-brand-bg border-t lg:border-t-0 lg:border-l border-gray-700 h-full">
                    <h3 className="text-lg font-bold p-4 border-b border-gray-700 flex-shrink-0">Comments</h3>
                    <div className="flex-grow overflow-y-auto p-4 space-y-5">
                        {isLoadingComments && (
                            <div className="flex justify-center items-center h-full">
                                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brand-primary"></div>
                            </div>
                        )}
                        {commentError && <p className="text-red-400 text-center px-4">{commentError}</p>}
                        {!isLoadingComments && !commentError && comments.length === 0 && <p className="text-brand-text-secondary text-center px-4">No comments to display.</p>}
                        
                        {!isLoadingComments && !commentError && comments.map(comment => (
                            <div key={comment.id} className="flex items-start space-x-3 animate-fade-in">
                                <img src={comment.authorProfileImageUrl} alt={comment.authorDisplayName} className="w-10 h-10 rounded-full flex-shrink-0 mt-1" />
                                <div className="flex-1">
                                    <div className="flex items-baseline space-x-2 text-sm">
                                        <p className="font-semibold text-brand-text leading-tight">{comment.authorDisplayName}</p>
                                        <p className="text-brand-text-secondary text-xs">{timeAgo(comment.publishedAt)}</p>
                                    </div>
                                    <div 
                                      className="mt-1 text-brand-text text-sm prose prose-sm prose-invert"
                                      dangerouslySetInnerHTML={{ __html: comment.textDisplay.replace(/\n/g, '<br />') }} 
                                    />
                                    <div className="flex items-center mt-2">
                                        <LikeIcon />
                                        <span className="text-xs text-brand-text-secondary">{comment.likeCount > 0 ? comment.likeCount : ''}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default VideoPlayer;
