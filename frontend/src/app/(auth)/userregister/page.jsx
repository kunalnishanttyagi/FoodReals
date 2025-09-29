"use client";
import React from 'react';
import axios from 'axios';

const UserRegister = () => {
    // The handleSubmit function is ready for your API integration.
    // I've kept the logic commented out as it was in the original file.
    const handleSubmit = async (e) => {
        e.preventDefault();

        const firstName = e.target.firstName.value;
        const lastName = e.target.lastName.value;
        const email = e.target.email.value;
        const password = e.target.password.value;

        console.log({
            fullName: `${firstName} ${lastName}`,
            email,
            password
        });
        const userData = {
            fullName: `${firstName} ${lastName}`,
            email,
            password
        };
        axios.post("http://localhost:3001/api/auth/user/register", 
    userData, { withCredentials: true })
      .then(response => {
        console.log(response.data);
        console.log("tokne" ,document.cookie)
        window.location.href = '/';
      })
      .catch(error => {
        console.error("There was an error registering!", error);
      });

        // Example API call (uncomment and adjust as needed)
        // try {
        //     const response = await axios.post("http://localhost:3000/api/auth/user/register", {
        //         fullName: firstName + " " + lastName,
        //         email,
        //         password
        //     }, {
        //         withCredentials: true
        //     });
        //     console.log(response.data);
        //     // navigate("/"); // Or router.push('/') in Next.js 13+
        // } catch (error) {
        //     console.error("Registration failed:", error);
        // }
    };

    return (
        <div className="flex items-center justify-center min-h-screen px-4 py-8 bg-gray-50 dark:bg-gray-900 bg-fixed bg-[radial-gradient(circle_at_30%_20%,_#f9fafb_0%,_#f9fafb_60%)] dark:bg-[radial-gradient(circle_at_70%_60%,_#1f2937_0%,_#111827_65%)]">
            <div role="region" aria-labelledby="user-register-title" className="w-full max-w-md p-6 space-y-5 bg-white border border-gray-200 rounded-lg shadow-md dark:bg-gray-800 dark:border-gray-700 sm:p-8">
                <header className="text-center">
                    <h1 id="user-register-title" className="mb-2 text-2xl font-semibold tracking-tight text-gray-900 dark:text-white">Create your account</h1>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Join to explore and enjoy delicious meals.</p>
                </header>

                <nav className="text-sm text-center text-gray-500 dark:text-gray-400">
                    <span className="font-semibold">Switch:</span>{' '}
                    <a href="/userregister" className="font-semibold text-indigo-600 hover:underline">User</a> •{' '}
                    <a href="/foodpartnerregister" className="font-semibold text-indigo-600 hover:underline">Food partner</a>
                </nav>

                <form className="flex flex-col gap-4" onSubmit={handleSubmit} noValidate>
                    <div className="flex flex-col gap-4 sm:flex-row">
                        <div className="flex flex-col flex-1 gap-1 min-w-0">
                            <label htmlFor="firstName" className="text-xs font-semibold tracking-wider text-gray-600 uppercase dark:text-gray-400">First Name</label>
                            <input
                                id="firstName"
                                name="firstName"
                                placeholder="Jane"
                                autoComplete="given-name"
                                className="w-full min-w-0 px-3 py-2 text-gray-900 bg-gray-100 border border-gray-300 rounded-md outline-none dark:bg-gray-700 dark:border-gray-600 dark:text-gray-50 dark:focus:bg-gray-900 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/50 transition"
                            />
                        </div>
                        <div className="flex flex-col flex-1 gap-1 min-w-0">
                            <label htmlFor="lastName" className="text-xs font-semibold tracking-wider text-gray-600 uppercase dark:text-gray-400">Last Name</label>
                            <input
                                id="lastName"
                                name="lastName"
                                placeholder="Doe"
                                autoComplete="family-name"
                                className="w-full min-w-0 px-3 py-2 text-gray-900 bg-gray-100 border border-gray-300 rounded-md outline-none dark:bg-gray-700 dark:border-gray-600 dark:text-gray-50 dark:focus:bg-gray-900 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/50 transition"
                            />
                        </div>
                    </div>

                    <div className="flex flex-col gap-1">
                        <label htmlFor="email" className="text-xs font-semibold tracking-wider text-gray-600 uppercase dark:text-gray-400">Email</label>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            placeholder="you@example.com"
                            autoComplete="email"
                            className="w-full px-3 py-2 text-gray-900 bg-gray-100 border border-gray-300 rounded-md outline-none dark:bg-gray-700 dark:border-gray-600 dark:text-gray-50 dark:focus:bg-gray-900 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/50 transition"
                        />
                    </div>

                    <div className="flex flex-col gap-1">
                        <label htmlFor="password" className="text-xs font-semibold tracking-wider text-gray-600 uppercase dark:text-gray-400">Password</label>
                        <input
                            id="password"
                            name="password"
                            type="password"
                            placeholder="••••••••"
                            autoComplete="new-password"
                            className="w-full px-3 py-2 text-gray-900 bg-gray-100 border border-gray-300 rounded-md outline-none dark:bg-gray-700 dark:border-gray-600 dark:text-gray-50 dark:focus:bg-gray-900 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/50 transition"
                        />
                    </div>

                    <button className="inline-flex items-center justify-center px-4 py-2.5 mt-2 font-semibold tracking-wide text-white bg-indigo-600 rounded-md cursor-pointer hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 active:translate-y-px transition-all" type="submit">
                        Sign Up
                    </button>
                </form>

                <div className="text-sm text-center text-gray-600 dark:text-gray-400">
                    Already have an account?{' '}
                    <a href="/userlogin" className="font-semibold text-indigo-600 hover:underline">
                        Sign in
                    </a>
                </div>
            </div>
        </div>
    );
};

export default UserRegister;

