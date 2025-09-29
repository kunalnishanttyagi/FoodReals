"use client"
import React from 'react';

// --- SVG Icons ---
const VideoIcon = ({ className = "w-8 h-8" }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="m15.75 10.5 4.72-4.72a.75.75 0 0 1 1.28.53v11.38a.75.75 0 0 1-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 0 0 2.25-2.25v-9A2.25 2.25 0 0 0 13.5 5.25h-9A2.25 2.25 0 0 0 2.25 7.5v9A2.25 2.25 0 0 0 4.5 18.75Z" />
    </svg>
);

const StoreIcon = ({ className = "w-8 h-8" }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 21v-7.5A2.25 2.25 0 0 0 11.25 11.25H4.5A2.25 2.25 0 0 0 2.25 13.5V21M3 7.5l6.75-5.25L18 7.5M21 21v-7.5A2.25 2.25 0 0 0 18.75 11.25h-2.25A2.25 2.25 0 0 0 14.25 13.5V21m-4.5-6.75h.008v.008h-.008v-.008Z" />
    </svg>
);

const GrowIcon = ({ className = "w-8 h-8" }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18 9 11.25l4.306 4.306a11.95 11.95 0 0 1 5.814-5.518l2.74-1.22m0 0-5.94-2.281m5.94 2.28-2.28 5.941" />
    </svg>
);

const StarIcon = () => (
    <svg className="w-5 h-5 text-yellow-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
);

// --- Components for Landing Page ---

const Header = () => (
    <header className="bg-white/5 backdrop-blur-lg fixed top-0 left-0 right-0 z-50">
        <div className="container mx-auto px-6 py-3 flex justify-between items-center">
            <h1 className="text-3xl font-bold text-white tracking-tighter">FoodReels</h1>
            <nav className="hidden md:flex items-center gap-6">
                <a href="#features" className="text-white/80 hover:text-white transition-colors">Features</a>
                <a href="#testimonials" className="text-white/80 hover:text-white transition-colors">Testimonials</a>
                <a href="/foodpartnerregister" className="text-white/80 hover:text-white transition-colors">For Stores</a>
            </nav>
            <div className="flex items-center gap-3">
                <a href="/userlogin" className="text-white text-sm font-semibold py-2 px-4 rounded-full transition-colors hover:bg-white/20">Login</a>
                <a href="/userregister" className="bg-white text-gray-900 text-sm font-bold py-2 px-4 rounded-full transition-transform hover:scale-105 active:scale-95 shadow-lg">
                    Sign Up
                </a>
            </div>
        </div>
    </header>
);

const HeroSection = () => (
    <section className="relative h-screen flex items-center justify-center text-center text-white bg-gray-900">
        <div 
            className="absolute inset-0 bg-cover bg-center opacity-40" 
            style={{backgroundImage: "url('https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=2070&auto=format&fit=crop')"}}>
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/60 to-transparent"></div>
        
        <div className="relative z-10 px-4">
            <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4" style={{textShadow: '0 3px 6px rgba(0,0,0,0.5)'}}>
                Discover Your Next Favorite Meal
            </h2>
            <p className="text-lg md:text-xl max-w-3xl mx-auto text-white/80 mb-8">
                Scroll through endless, mouth-watering food reels from local restaurants and hidden gems. Your next culinary adventure is just a swipe away.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                {/* <a href="/reels" className="bg-indigo-600 text-white font-bold py-3 px-8 rounded-full text-lg transition-transform hover:scale-105 shadow-lg">
                    Explore Reels
                </a>
                <a href="/foodpartner/register" className="bg-white/10 backdrop-blur-md border border-white/20 text-white font-bold py-3 px-8 rounded-full text-lg transition-transform hover:scale-105 shadow-lg">
                    I'm a Business
                </a> */}
            </div>
        </div>
    </section>
);

const FeaturesSection = () => (
    <section id="features" className="py-20 bg-gray-900 text-white">
        <div className="container mx-auto px-6 text-center">
            <h2 className="text-3xl font-bold mb-3">Everything You Need To Get Hungry</h2>
            <p className="text-white/70 mb-12 max-w-2xl mx-auto">From finding new spots to helping businesses grow, we're connecting communities through food.</p>
            <div className="grid md:grid-cols-3 gap-12">
                <div className="flex flex-col items-center">
                    <div className="bg-indigo-500/10 p-4 rounded-full mb-4">
                        <VideoIcon className="text-indigo-400"/>
                    </div>
                    <h3 className="text-xl font-semibold mb-2">Watch & Discover</h3>
                    <p className="text-white/70">Experience the best local food through short, engaging video reels. It's window shopping for your stomach!</p>
                </div>
                <div className="flex flex-col items-center">
                    <div className="bg-indigo-500/10 p-4 rounded-full mb-4">
                        <StoreIcon className="text-indigo-400"/>
                    </div>
                    <h3 className="text-xl font-semibold mb-2">Visit Local Stores</h3>
                    <p className="text-white/70">Fallen in love with a dish? Find the store's location, hours, and menu right from the app and pay them a visit.</p>
                </div>
                <div className="flex flex-col items-center">
                    <div className="bg-indigo-500/10 p-4 rounded-full mb-4">
                        <GrowIcon className="text-indigo-400"/>
                    </div>
                    <h3 className="text-xl font-semibold mb-2">Grow Your Business</h3>
                    <p className="text-white/70">Are you a restaurant owner? Upload reels, reach thousands of local foodies, and turn viewers into loyal customers.</p>
                </div>
            </div>
        </div>
    </section>
);

const TestimonialCard = ({ quote, name, role, avatar }) => (
    <div className="bg-white/5 border border-white/10 p-6 rounded-lg backdrop-blur-lg">
        <div className="flex items-center mb-4">
            <img className="w-12 h-12 rounded-full object-cover mr-4" src={avatar} alt={name} />
            <div>
                <p className="font-bold">{name}</p>
                <p className="text-sm text-white/60">{role}</p>
            </div>
        </div>
        <div className="flex mb-3">
            {[...Array(5)].map((_, i) => <StarIcon key={i} />)}
        </div>
        <p className="text-white/80">"{quote}"</p>
    </div>
);

const TestimonialsSection = () => (
    <section id="testimonials" className="py-20 bg-gray-900 text-white" style={{backgroundImage: "url('/noise.png')"}}>
         <div className="container mx-auto px-6">
            <h2 className="text-3xl font-bold text-center mb-3">Loved by Foodies & Stores</h2>
            <p className="text-white/70 text-center mb-12 max-w-2xl mx-auto">Don't just take our word for it. Here's what our community is saying.</p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                <TestimonialCard 
                    name="Sarah L." 
                    role="Local Foodie" 
                    avatar="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1887&auto=format&fit=crop"
                    quote="I've found so many amazing restaurants I never knew existed! FoodReels is my go-to for deciding where to eat out."
                />
                <TestimonialCard 
                    name="Marco R." 
                    role="Pizzeria Owner" 
                    avatar="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=1887&auto=format&fit=crop"
                    quote="Since joining FoodReels, our weekend traffic has increased by over 30%. The ability to showcase our specials with video is a game-changer."
                />
                <TestimonialCard 
                    name="David C." 
                    role="Taco Truck Enthusiast" 
                    avatar="https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?q=80&w=1780&auto=format&fit=crop"
                    quote="Finally, an easy way to see what the food actually looks like before I go. The reels are short, fun, and make me so hungry."
                />
            </div>
        </div>
    </section>
);

const CtaSection = () => (
     <section className="py-20 bg-gray-800 text-white">
        <div className="container mx-auto px-6 text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to Join the Feast?</h2>
            <p className="text-white/70 mb-8 max-w-xl mx-auto">Create an account to start saving your favorite spots, or register your business to start reaching new customers today.</p>
             <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="/userregister" className="bg-indigo-600 text-white font-bold py-3 px-8 rounded-full text-lg transition-transform hover:scale-105 shadow-lg">
                    Sign Up as a Foodie
                </a>
                <a href="/foodpartnerregister" className="bg-white text-gray-900 font-bold py-3 px-8 rounded-full text-lg transition-transform hover:scale-105 shadow-lg">
                    Register Your Store
                </a>
            </div>
        </div>
     </section>
);

const Footer = () => (
    <footer className="bg-gray-900 text-white/60 py-8">
        <div className="container mx-auto px-6 text-center">
            <p>&copy; {new Date().getFullYear()} FoodReels. All Rights Reserved.</p>
            <div className="flex justify-center gap-6 mt-4">
                <a href="#" className="hover:text-white">Terms of Service</a>
                <a href="#" className="hover:text-white">Privacy Policy</a>
                <a href="#" className="hover:text-white">Contact</a>
            </div>
        </div>
    </footer>
);

// --- Main Landing Page Component ---
const App = () => {
    return (
        <div className="bg-gray-900 font-sans">
            <Header />
            <main>
                <HeroSection />
                <FeaturesSection />
                <TestimonialsSection />
                <CtaSection />
            </main>
            <Footer />
        </div>
    );
};

export default App;

