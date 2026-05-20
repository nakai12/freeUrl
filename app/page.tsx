"use client";

import VideoCard from '@/components/VideoCard';
import { useState } from 'react';

export default function Home() {
    //useStateで追加できるように
    //初期値を仮設定
    const [videos, setVideos] = useState([
        {
            id: 1,
            title: "test1",
            thumbnail: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=640&auto=format&fit=crop",
            category: "none"
        },
        {
            id: 2,
            title: "test2",
            thumbnail: "https://",
            category: "none",
        },

    ]);

    // urlをinput
    // youtubeのみ対応2026_0520ver
    const [inputUrl, setInputUrl] = useState("");

    // YouTubeのURLからVideo IDを抜き出す関数
    const getYouTubeId = (url: string) => {
        const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
        const match = url.match(regExp);
        return (match && match[2].length === 11) ? match[2] : null;
    };

    // 追加用の関数作成をしたかった
    const handleAddVideo = (e: React.FormEvent) => {
        //必要な操作
        //ページリロード対策・空文字対策
        e.preventDefault();
        if (!inputUrl.trim()) return;

        const videoId = getYouTubeId(inputUrl);

        let newVideo;

        if (videoId) {
            newVideo = {
                id: Date.now(),
                title: `YouTube Video (ID: ${videoId})`,
                thumbnail: `https://img.youtube.com/vi/${videoId}/mqdefault.jpg`,
                category: "YouTube"
            };
        }
        //仮設でこれがないと一旦エラー
        else {
            newVideo = {
                id: Date.now(),
                title: "unknown",
                thumbnail: "none",
                category: "unknown"
            };
        }

        setVideos([newVideo, ...videos]);
        setInputUrl("");
    };

    return (
        <div className="min-h-screen bg-gray-50">
            <nav className="p-4 bg-white border-b sticky top-0 z-10 text-center font-bold">FREE URL</nav>
            <main className="max-w-4xl mx-auto p-6">
                <section className="mb-12 text-center">
                    <h1 className="text-3xl font-extrabold mb-4">動画を共有する</h1>
                    <form onSubmit={handleAddVideo} className="flex gap-2 p-2 bg-white rounded-2xl shadow-lg border border-gray-200">
                        <input
                            type="text"
                            value={inputUrl}
                            onChange={(e) => setInputUrl(e.target.value)}
                            placeholder="YouTubeのURLを入力..."
                            className="flex-1 px-4 py-3 outline-none"
                        />
                        <button type="submit" className="bg-blue-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-blue-700 transition">
                            追加
                        </button>
                    </form>
                </section>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {videos.map((video) => (
                        <VideoCard key={video.id} {...video} />
                    ))}
                </div>
            </main>
        </div>
    );
}