"use client";
import axios from 'axios';
import React from 'react';

const FoodPartnerRegister = () => {
    // The handleSubmit function is ready for your API integration.
    const handleSubmit = async (e) => {
        e.preventDefault();

        const businessName = e.target.businessName.value;
        const contactName = e.target.contactName.value;
        const phone = e.target.phone.value;
        const email = e.target.email.value;
        const password = e.target.password.value;
        const address = e.target.address.value;

        console.log({
            businessName,
            contactName,
            phone,
            email,
            password,
            address
        });
        const userData = {
            fullName: contactName,
            businessName: businessName,
            phone,
            email,
            password,
            address
        };
        console.log("making request");
        axios.post("http://localhost:3001/api/auth/foodpartner/register", 
    userData, { withCredentials: true })
      .then(response => {
        console.log(response.data);
        console.log("tokne" ,document.cookie)
        window.location.href = '/general/partner';
      })
      .catch(error => {
        console.error("There was an error registering!", error);
      });

        // Example API call (uncomment and adjust as needed)
        // try {
        //     const response = await axios.post("http://localhost:3000/api/auth/food-partner/register", {
        //         name: businessName,
        //         contactName,
        //         phone,
        //         email,
        //         password,
        //         address
        //     }, { withCredentials: true });
        //     console.log(response.data);
        //     // navigate("/create-food"); // Redirect after successful registration
        // } catch (error) {
        //     console.error("There was an error registering!", error);
        // }
    };

    return (
        <div className="flex items-center justify-center min-h-screen px-4 py-8 bg-gray-50 dark:bg-gray-900 bg-fixed bg-[radial-gradient(circle_at_30%_20%,_#f9fafb_0%,_#f9fafb_60%)] dark:bg-[radial-gradient(circle_at_70%_60%,_#1f2937_0%,_#111827_65%)]">
            <div role="region" aria-labelledby="partner-register-title" className="w-full max-w-md p-6 space-y-5 bg-white border border-gray-200 rounded-lg shadow-md dark:bg-gray-800 dark:border-gray-700 sm:p-8">
                <header className="text-center">
                    <h1 id="partner-register-title" className="mb-2 text-2xl font-semibold tracking-tight text-gray-900 dark:text-white">Partner sign up</h1>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Grow your business with our platform.</p>
                </header>

                <nav className="text-sm text-center text-gray-500 dark:text-gray-400">
                    <span className="font-semibold">Switch:</span>{' '}
                    <a href="/userregister" className="font-semibold text-indigo-600 hover:underline">User</a> •{' '}
                    <a href="/foodpartnerregister" className="font-semibold text-indigo-600 hover:underline">Food partner</a>
                </nav>

                <form className="flex flex-col gap-4" onSubmit={handleSubmit} noValidate>
                    <div className="flex flex-col gap-1">
                        <label htmlFor="businessName" className="text-xs font-semibold tracking-wider text-gray-600 uppercase dark:text-gray-400">Business Name</label>
                        <input id="businessName" name="businessName" placeholder="Tasty Bites" autoComplete="organization" className="w-full px-3 py-2 text-gray-900 bg-gray-100 border border-gray-300 rounded-md outline-none dark:bg-gray-700 dark:border-gray-600 dark:text-gray-50 dark:focus:bg-gray-900 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/50 transition" />
                    </div>

                    <div className="flex flex-col gap-4 sm:flex-row">
                        <div className="flex flex-col flex-1 gap-1 min-w-0">
                            <label htmlFor="contactName" className="text-xs font-semibold tracking-wider text-gray-600 uppercase dark:text-gray-400">Contact Name</label>
                            <input id="contactName" name="contactName" placeholder="Jane Doe" autoComplete="name" className="w-full min-w-0 px-3 py-2 text-gray-900 bg-gray-100 border border-gray-300 rounded-md outline-none dark:bg-gray-700 dark:border-gray-600 dark:text-gray-50 dark:focus:bg-gray-900 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/50 transition" />
                        </div>
                        <div className="flex flex-col flex-1 gap-1 min-w-0">
                            <label htmlFor="phone" className="text-xs font-semibold tracking-wider text-gray-600 uppercase dark:text-gray-400">Phone</label>
                            <input id="phone" name="phone" placeholder="+1 555 123 4567" autoComplete="tel" className="w-full min-w-0 px-3 py-2 text-gray-900 bg-gray-100 border border-gray-300 rounded-md outline-none dark:bg-gray-700 dark:border-gray-600 dark:text-gray-50 dark:focus:bg-gray-900 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/50 transition" />
                        </div>
                    </div>
                    
                    <div className="flex flex-col gap-1">
                        <label htmlFor="email" className="text-xs font-semibold tracking-wider text-gray-600 uppercase dark:text-gray-400">Email</label>
                        <input id="email" name="email" type="email" placeholder="business@example.com" autoComplete="email" className="w-full px-3 py-2 text-gray-900 bg-gray-100 border border-gray-300 rounded-md outline-none dark:bg-gray-700 dark:border-gray-600 dark:text-gray-50 dark:focus:bg-gray-900 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/50 transition" />
                    </div>

                    <div className="flex flex-col gap-1">
                        <label htmlFor="password" className="text-xs font-semibold tracking-wider text-gray-600 uppercase dark:text-gray-400">Password</label>
                        <input id="password" name="password" type="password" placeholder="Create password" autoComplete="new-password" className="w-full px-3 py-2 text-gray-900 bg-gray-100 border border-gray-300 rounded-md outline-none dark:bg-gray-700 dark:border-gray-600 dark:text-gray-50 dark:focus:bg-gray-900 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/50 transition" />
                    </div>
                    
                    <div className="flex flex-col gap-1">
                        <label htmlFor="address" className="text-xs font-semibold tracking-wider text-gray-600 uppercase dark:text-gray-400">Address</label>
                        <input id="address" name="address" placeholder="123 Market Street" autoComplete="street-address" className="w-full px-3 py-2 text-gray-900 bg-gray-100 border border-gray-300 rounded-md outline-none dark:bg-gray-700 dark:border-gray-600 dark:text-gray-50 dark:focus:bg-gray-900 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/50 transition" />
                        <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">Full address helps customers find you faster.</p>
                    </div>

                    <button className="inline-flex items-center justify-center px-4 py-2.5 mt-2 font-semibold tracking-wide text-white bg-indigo-600 rounded-md cursor-pointer hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 active:translate-y-px transition-all" type="submit">
                        Create Partner Account
                    </button>
                </form>

                <div className="text-sm text-center text-gray-600 dark:text-gray-400">
                    Already a partner?{' '}
                    <a href="/foodpartnerlogin" className="font-semibold text-indigo-600 hover:underline">
                        Sign in
                    </a>
                </div>
            </div>
        </div>
    );
};

export default FoodPartnerRegister;
