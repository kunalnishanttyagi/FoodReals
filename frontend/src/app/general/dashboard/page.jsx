"use client"
import React, { useEffect, useState, useRef } from 'react'
import axios from 'axios';
import Link from 'next/link';

// --- SVG Icons ---
const LikeIcon = ({ className = "w-7 h-7" }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
    </svg>
);

const SaveIcon = ({ className = "w-7 h-7" }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
    </svg>
);

const HomeIcon = ({ className = "w-6 h-6" }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
        <polyline points="9 22 9 12 15 12 15 22"></polyline>
    </svg>
);


// --- Reel Component with Autoplay Logic ---
const Reel = ({ video, likeVideo, saveVideo, isVisible }) => {
    const videoRef = useRef(null);

    useEffect(() => {
        if (isVisible) {
            videoRef.current?.play();
        } else {
            videoRef.current?.pause();
            if (videoRef.current) {
                videoRef.current.currentTime = 0;
            }
        }
    }, [isVisible]);

    return (
        <div className="relative h-dvh w-full snap-start bg-black">
            <video
                ref={videoRef}
                className="absolute inset-0 w-full h-full object-cover"
                src={video.video}
                loop
                muted
                playsInline
            ></video>
            <div className="absolute inset-0 flex items-end pointer-events-none">
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 via-40% to-transparent"></div>
                
                {/* Reel content: Info and Action Buttons */}
                <div className="relative w-full p-4 pb-20 flex items-end gap-4 pointer-events-auto md:p-8">
                    <div className="flex flex-col gap-3 flex-grow">
                         <h3 className="text-white font-bold text-lg [text-shadow:0_2px_4px_rgba(0,0,0,0.6)]">
                           {video.name || "Delicious Food Video"}
                        </h3>
                        <p className="text-white [text-shadow:0_1px_2px_rgba(0,0,0,0.5)] text-base leading-tight line-clamp-2 overflow-hidden max-w-[80ch] md:text-lg">
                           {video.description}
                        </p>
                        {video.foodPartner && (<Link href={`/general/foodpartner/${video.foodPartner}`} className="self-start bg-indigo-600 text-white rounded-full py-2 px-5 font-bold tracking-wide no-underline shadow-lg transition hover:bg-indigo-500 active:translate-y-px focus-visible:outline focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2">
                            Visit Store
                        </Link>)}
                    </div>
                    
                    <div className="flex flex-col gap-4">
                        <div className="flex flex-col items-center gap-1 text-white">
                            <button onClick={() => likeVideo(video)} className="w-12 h-12 rounded-full grid place-items-center bg-black/40 backdrop-blur-sm text-white border border-white/15 shadow-lg active:translate-y-px transition-transform">
                                <LikeIcon />
                            </button>
                            <span className="text-xs font-semibold">{video.likeCount}</span>
                        </div>
                         <div className="flex flex-col items-center gap-1 text-white">
                            <button onClick={() => saveVideo(video)} className="w-12 h-12 rounded-full grid place-items-center bg-black/40 backdrop-blur-sm text-white border border-white/15 shadow-lg active:translate-y-px transition-transform">
                                <SaveIcon />
                            </button>
                            <span className="text-xs font-semibold">{video.savesCount}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

// --- Main Page Component ---
const App = () => {
    const [videos, setVideos] = useState([]);
    const [savedVideos, setSavedVideos] = useState([]);
    const [visibleReelId, setVisibleReelId] = useState(null);
    const [activeTab, setActiveTab] = useState('home');
    const reelRefs = useRef({});

    useEffect(() => {
        axios.get("http://localhost:3001/api/food", { withCredentials: true })
            .then(response => {
                console.log(response.data);
                setVideos(response.data.foodItems)
                // if (response.data.foodItems && response.data.foodItems.length > 0) {
                //     setVisibleReelId(response.data.foodItems[0]._id);
                // }
            })
            .catch((err) => { 
                console.error("Error fetching videos:", err);
            })
    }, [])

    const fetchSavedVideos = async () => {
        try {
            console.log("Fetching saved videos...");
            // IMPORTANT: Replace this with your actual endpoint for fetching saved videos
            const response = await axios.get("http://localhost:3001/api/food/getSavedFood", { withCredentials: true });
            console.log("Saved videos response:", response.data);
            if(response.data && response.data.savedFoods) {
                const savedFoods = response.data.savedFoods.map((item) => ({
                    _id: item.foodId._id,
                    video: item.foodId.video,
                    description: item.foodId.description,
                    likeCount: item.foodId.likeCount,
                    savesCount: item.foodId.savesCount,
                    commentsCount: item.foodId.commentsCount,
                    foodPartner: item.foodId.foodPartner,
                }))
                setSavedVideos(savedFoods)
                setVisibleReelId(savedFoods[0]._id);
                console.log("Saved videos set:", savedFoods);
            }
        } catch (error) {
            console.error("Error fetching saved videos:", error);
            setSavedVideos([]); // Clear saved videos on error
        }
    };


    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setVisibleReelId(entry.target.dataset.videoId);
                    }
                });
            },
            { threshold: 0.5 }
        );

        const currentRefs = reelRefs.current;
        Object.values(currentRefs).forEach(ref => {
            if (ref) observer.observe(ref);
        });

        return () => {
            Object.values(currentRefs).forEach(ref => {
                if (ref) observer.unobserve(ref);
            });
        };
    }, [videos, savedVideos, activeTab]);

    async function likeVideo(item) {
        try {
            const response = await axios.post("http://localhost:3001/api/food/like", { foodId: item._id }, { withCredentials: true })
            if (response.data.like) {
                console.log("Video liked");
                const updateVideoList = (list) => list.map((v) => v._id === item._id ? { ...v, likeCount: v.likeCount + 1 } : v);
                setVideos(updateVideoList);
                setSavedVideos(updateVideoList);
            } else {
                console.log("Video unliked");
                 const updateVideoList = (list) => list.map((v) => v._id === item._id ? { ...v, likeCount: v.likeCount - 1 } : v);
                setVideos(updateVideoList);
                setSavedVideos(updateVideoList);
            }
        } catch (error) {
            console.error("Error liking video:", error);
        }
    }

    async function saveVideo(item) {
        try {
            const response = await axios.post("http://localhost:3001/api/food/save", { foodId: item._id }, { withCredentials: true })
            if (response.data.save) {
                 const updateVideoList = (list) => list.map((v) => v._id === item._id ? { ...v, savesCount: v.savesCount + 1 } : v);
                 setVideos(updateVideoList);
                 setSavedVideos(prev => [...prev, {...item, savesCount: item.savesCount + 1}]);
            } else {
                 const updateVideoList = (list) => list.map((v) => v._id === item._id ? { ...v, savesCount: v.savesCount - 1 } : v);
                 setVideos(updateVideoList);
                 setSavedVideos(prev => prev.filter(v => v._id !== item._id));
            }
        } catch(error) {
            console.error("Error saving video:", error);
        }
    }

    const handleTabClick = (tab) => {
        console.log("Tab clicked:", tab);
        setActiveTab(tab);
        if (tab === 'saved') {
            if(savedVideos.length > 0) {
                setVisibleReelId(savedVideos[0]._id);
            } else {
                console.log("Fetching saved videos...");
            fetchSavedVideos();}
        } else {
             if (videos.length > 0) {
                setVisibleReelId(videos[0]._id);
            }
        }
    };
    
    const renderReels = (videoList) => (
        <div className="h-full w-full overflow-y-auto snap-y snap-mandatory overscroll-contain scroll-smooth">
            {videoList.map((video) => (
                <div 
                    key={video._id} 
                    ref={el => reelRefs.current[video._id] = el}
                    data-video-id={video._id}
                >
                    <Reel
                        video={video}
                        likeVideo={likeVideo}
                        saveVideo={saveVideo}
                        isVisible={visibleReelId === video._id}
                    />
                </div>
            ))}
        </div>
    );

    return (
        <main className="h-dvh bg-black overflow-hidden relative font-sans">
            <div className="h-full w-full">
                {activeTab === 'home' && (
                    videos.length > 0 ? renderReels(videos) : (
                         <div className="h-full w-full grid place-items-center text-white text-center p-4">
                            <div>
                                <h2 className="text-xl font-semibold mb-2">No videos yet</h2>
                                <p className="text-gray-400">Check back later for some delicious content!</p>
                            </div>
                        </div>
                    )
                )}
                {activeTab === 'saved' && (
                    savedVideos.length > 0 ? renderReels(savedVideos) : (
                        <div className="h-full w-full grid place-items-center text-white text-center p-4">
                            <div>
                                <SaveIcon className="w-12 h-12 mx-auto mb-4 text-gray-500" />
                                <h2 className="text-xl font-semibold mb-2">Your Saved Videos</h2>
                                <p className="text-gray-400">You haven't saved any videos yet.</p>
                            </div>
                        </div>
                    )
                )}
            </div>

            {/* --- Bottom Navigation Bar --- */}
            <nav className="absolute bottom-0 left-0 right-0 h-16 bg-black/30 backdrop-blur-lg border-t border-white/10 flex justify-around items-center z-10">
                <button onClick={() => handleTabClick('home')} className={`flex flex-col items-center gap-1 transition-colors duration-200 ${activeTab === 'home' ? 'text-white' : 'text-gray-400 hover:text-white'}`}>
                    <HomeIcon />
                    <span className="text-xs font-medium">Home</span>
                </button>
                <button onClick={() => handleTabClick('saved')} className={`flex flex-col items-center gap-1 transition-colors duration-200 ${activeTab === 'saved' ? 'text-white' : 'text-gray-400 hover:text-white'}`}>
                    <SaveIcon className="w-6 h-6" />
                    <span className="text-xs font-medium">Saved</span>
                </button>
            </nav>
        </main>
    )
}

export default App;

