"use client"
import React, { useState, useEffect } from 'react';
import axios from 'axios';

// --- SVG Icons for Pills ---
const BusinessIcon = () => (
    <svg className="w-5 h-5 mr-2 text-gray-600 dark:text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="8.5" cy="7" r="4"></circle><polyline points="17 11 19 13 23 9"></polyline>
    </svg>
);

const AddressIcon = () => (
    <svg className="w-5 h-5 mr-2 text-gray-500 dark:text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle>
    </svg>
);
const PhoneIcon = () => (
    <svg className="w-5 h-5 mr-2 text-gray-500 dark:text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
    </svg>
);

const Profile = () => {
    const [profile, setProfile] = useState(null);
    const [videos, setVideos] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [id, setId] = useState(null);

    useEffect(() => {
        // Since we are not in a Next.js environment, we get the ID from the window URL.
        // This assumes the URL is something like /profile/12345
        const pathParts = window.location.pathname.split('/');
        const urlId = pathParts.pop() || pathParts.pop(); // Handles optional trailing slash
        if (urlId) {
            setId(urlId);
        } else {
            console.error("Could not determine profile ID from the URL.");
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        if (id) {
            setIsLoading(true);
            axios.get(`http://localhost:3001/api/foodpartner/${id}`, { withCredentials: true })
                .then(response => {
                    const { foodPartner } = response.data;
                    setProfile(foodPartner);
                    setVideos(foodPartner.foodItems || []);
                })
                .catch(error => {
                    console.error("Error fetching profile:", error);
                })
                .finally(() => {
                    setIsLoading(false);
                });
        }
    }, [id]);

    if (isLoading) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-gray-50 dark:bg-black">
                <p className="text-gray-500 dark:text-gray-400">Loading profile...</p>
            </div>
        );
    }

    return (
        <main className="min-h-screen bg-gray-50 dark:bg-black text-gray-900 dark:text-gray-100">
            <div className="max-w-4xl mx-auto p-4 sm:p-6 lg:p-8 flex flex-col gap-6">
                {/* --- Profile Header --- */}
                <section className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl shadow-sm p-6 flex flex-col gap-6">
                    <div className="grid grid-cols-[72px_1fr] sm:grid-cols-[96px_1fr] md:grid-cols-[120px_1fr] items-center gap-6">
                        <img 
                            className="w-[72px] h-[72px] sm:w-24 sm:h-24 md:w-32 md:h-32 rounded-full object-cover bg-gray-100 dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700" 
                            src={profile?.avatarUrl || "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=2080&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"} 
                            alt={`${profile?.businessName || 'Partner'}'s avatar`} />
                        
                        <div className="grid gap-3">
                            <h1 className="inline-flex items-center rounded-lg py-2 px-3 bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 w-fit shadow-sm text-lg sm:text-xl font-bold" title="Business name">
                                <BusinessIcon />
                                {profile?.businessName}
                            </h1>
                            <p className="inline-flex items-center rounded-lg py-2 px-3 bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 w-fit shadow-sm text-sm sm:text-base text-gray-600 dark:text-gray-400" title="Address">
                                <AddressIcon />
                                {profile?.address}
                            </p>
                            <p className="inline-flex items-center rounded-lg py-2 px-3 bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 w-fit shadow-sm text-sm sm:text-base text-gray-600 dark:text-gray-400" title="Address">
                                <PhoneIcon />
                                {profile?.phone}
                            </p>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 sm:gap-6 border-t border-dashed border-gray-200 dark:border-gray-700 pt-6">
                        <div className="grid justify-items-center gap-1">
                            <span className="text-sm sm:text-base font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Total Meals</span>
                            <span className="text-2xl sm:text-3xl font-extrabold">{profile?.totalMeals || 0}</span>
                        </div>
                        <div className="grid justify-items-center gap-1">
                            <span className="text-sm sm:text-base font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Served</span>
                            <span className="text-2xl sm:text-3xl font-extrabold">{profile?.customersServed || 0}</span>
                        </div>
                    </div>
                </section>

                {/* --- Videos Grid --- */}
                <section aria-label="Videos">
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-1">
                        {videos.map((v) => (
                            <div key={v._id} className="aspect-[3/4] bg-gray-200 dark:bg-gray-800">
                                <video
                                    className="w-full h-full object-cover"
                                    src={v.video} 
                                    muted 
                                    playsInline
                                    loop
                                    onMouseOver={e => e.target.play()}
                                    onMouseOut={e => e.target.pause()}
                                ></video>
                            </div>
                        ))}
                    </div>
                </section>
            </div>
        </main>
    )
}

export default Profile;

