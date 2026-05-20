"use client";

import { useState } from 'react';
import { ThumbsUp } from 'lucide-react';

export default function VideoCard({ title, thumbnail, category }: any) {
    const [likes, setLikes] = useState(0);
    const [isLiked, setIsLiked] = useState(false);

    const handleLike = () => {
        setLikes(isLiked ? likes - 1 : likes + 1);
        setIsLiked(!isLiked);
    };

    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition">
            {/* サムネイルエリア */}
            <div className="aspect-video bg-gray-200 relative">
                <img src={thumbnail} alt={title} className="w-full h-full object-cover" />
            </div>

            <div className="p-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-bold text-blue-600 uppercase">{category}</span>
                    
                    <button 
                        onClick={handleLike}
                        className={`flex items-center gap-1.5 px-3 py-1 rounded-full border transition-all ${
                            isLiked 
                                ? 'bg-blue-50 border-blue-200 text-blue-600' 
                                : 'bg-white border-gray-200 text-gray-500 hover:bg-gray-50'
                        }`}
                    >
                        <ThumbsUp size={14} className={isLiked ? "fill-current" : ""} />
                        <span className="text-xs font-bold">{likes}</span>
                    </button>
                </div>

                <h3 className="font-semibold text-gray-900 line-clamp-2 h-12">
                    {title}
                </h3>

                <button className="mt-3 w-full py-2 bg-gray-900 text-white text-sm rounded-lg hover:bg-gray-800 transition shadow-sm">
                    動画を見る
                </button>
            </div>
        </div>
    );
}