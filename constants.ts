
import { AspectRatio } from './types';

export const YOUTUBE_API_KEY = "AIzaSyDab51zNFFgG0qrxBrMEDqdoN-Lf8677ac";
export const YOUTUBE_API_URL = "https://www.googleapis.com/youtube/v3";

export const ASPECT_RATIOS: { label: string; value: AspectRatio }[] = [
    { label: "Square", value: "1:1" },
    { label: "Landscape", value: "16:9" },
    { label: "Portrait", value: "9:16" },
    { label: "Standard", value: "4:3" },
    { label: "Classic Film", value: "3:4" },
];
