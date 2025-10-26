import { YOUTUBE_API_KEY, YOUTUBE_API_URL } from '../constants';
import { YouTubeVideo, YouTubeComment } from '../types';

// Fix: Add interfaces for YouTube API statistics to ensure type safety.
interface YouTubeVideoStatistics {
    viewCount: string;
    likeCount: string;
}

interface YouTubeChannelStatistics {
    subscriberCount: string;
}

const formatNumber = (num: number): string => {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
    return num.toString();
};

export const fetchVideos = async (query: string): Promise<YouTubeVideo[]> => {
    try {
        // 1. Search for videos to get basic details and IDs
        const searchResponse = await fetch(
            `${YOUTUBE_API_URL}/search?part=snippet&q=${query}&type=video&maxResults=24&key=${YOUTUBE_API_KEY}`
        );
        if (!searchResponse.ok) throw new Error('Failed to search for videos');
        const searchData = await searchResponse.json();

        if (!searchData.items || searchData.items.length === 0) {
            return [];
        }

        const videoItems = searchData.items.map((item: any) => ({
            id: item.id.videoId,
            title: item.snippet.title,
            thumbnailUrl: item.snippet.thumbnails.high.url,
            channelTitle: item.snippet.channelTitle,
            channelId: item.snippet.channelId,
            description: item.snippet.description,
        }));
        
        const videoIds = videoItems.map((item: any) => item.id).join(',');
        const channelIds = [...new Set(videoItems.map((item: any) => item.channelId))].join(',');

        // 2. Fetch detailed statistics for all videos in one go
        const videosResponse = await fetch(
            `${YOUTUBE_API_URL}/videos?part=statistics&id=${videoIds}&key=${YOUTUBE_API_KEY}`
        );
        if (!videosResponse.ok) throw new Error('Failed to fetch video statistics');
        const videosData = await videosResponse.json();
        // Fix: Explicitly type the map to ensure type safety for video statistics.
        const videoStatsMap = new Map<string, YouTubeVideoStatistics>(videosData.items.map((item: any) => [item.id, item.statistics]));

        // 3. Fetch statistics for all channels in one go
        const channelsResponse = await fetch(
            `${YOUTUBE_API_URL}/channels?part=statistics&id=${channelIds}&key=${YOUTUBE_API_KEY}`
        );
        if (!channelsResponse.ok) throw new Error('Failed to fetch channel statistics');
        const channelsData = await channelsResponse.json();
        // Fix: Explicitly type the map to ensure type safety for channel statistics.
        const channelStatsMap = new Map<string, YouTubeChannelStatistics>(channelsData.items.map((item: any) => [item.id, item.statistics]));

        // 4. Combine all data
        const combinedData: YouTubeVideo[] = videoItems.map((item: any) => {
            const videoStats = videoStatsMap.get(item.id);
            const channelStats = channelStatsMap.get(item.channelId);
            return {
                ...item,
                // Fix: The properties are now accessed from typed objects, resolving the 'unknown' type error.
                viewCount: videoStats ? formatNumber(parseInt(videoStats.viewCount, 10)) : 'N/A',
                likeCount: videoStats ? formatNumber(parseInt(videoStats.likeCount, 10)) : 'N/A',
                subscriberCount: channelStats ? formatNumber(parseInt(channelStats.subscriberCount, 10)) : 'N/A',
            };
        });

        return combinedData;

    } catch (error) {
        console.error("Error fetching YouTube data:", error);
        throw error;
    }
};

export const fetchComments = async (videoId: string): Promise<YouTubeComment[]> => {
    try {
        const response = await fetch(
            `${YOUTUBE_API_URL}/commentThreads?part=snippet&videoId=${videoId}&key=${YOUTUBE_API_KEY}&maxResults=25&order=relevance`
        );
        if (!response.ok) {
            // For videos with disabled comments, the API returns a 403.
            // We can treat this as "no comments" instead of an error.
            if (response.status === 403) {
                return [];
            }
            throw new Error('Failed to fetch comments');
        }
        const data = await response.json();

        if (!data.items) {
            return [];
        }

        return data.items.map((item: any): YouTubeComment => {
            const snippet = item.snippet.topLevelComment.snippet;
            return {
                id: item.snippet.topLevelComment.id,
                authorDisplayName: snippet.authorDisplayName,
                authorProfileImageUrl: snippet.authorProfileImageUrl,
                textDisplay: snippet.textDisplay,
                likeCount: snippet.likeCount,
                publishedAt: snippet.publishedAt,
            };
        });

    } catch (error) {
        console.error("Error fetching YouTube comments:", error);
        throw error;
    }
};
