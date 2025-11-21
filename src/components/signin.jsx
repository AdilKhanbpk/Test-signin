// import React, { useState } from 'react';

// export default function SignIn() {
//     const [email, setEmail] = useState('');
//     const [password, setPassword] = useState('');
//     const [message, setMessage] = useState('');
//     const [isError, setIsError] = useState(false);
//     const [loading, setLoading] = useState(false);

//     // Backend API URL - Update this to your backend URL
//     const API_URL = 'http://localhost:4000';

//     const handleSignIn = async () => {
//         setLoading(true);
//         setMessage('');

//         try {
//             const response = await fetch(`${API_URL}/api/signin`, {
//                 method: 'POST',
//                 headers: {
//                     'Content-Type': 'application/json',
//                 },
//                 body: JSON.stringify({
//                     email: email,
//                     password: password
//                 })
//             });

//             const data = await response.json();

//             if (data.success) {
//                 setIsError(false);
//                 setMessage(data.message);
//             } else {
//                 setIsError(true);
//                 setMessage(data.message);
//             }
//         } catch (err) {
//             setIsError(true);
//             setMessage('Cannot connect to server. Please try again.');
//         } finally {
//             setLoading(false);
//         }
//     };

//     const handleKeyPress = (e) => {
//         if (e.key === 'Enter' && email && password) {
//             handleSignIn();
//         }
//     };

//     return (
//         <div className="min-h-screen min-w-full flex items-center justify-center p-4" style={{
//             background: 'linear-gradient(135deg, #0066FF 0%, #00A3FF 100%)',
//             position: 'fixed',
//             top: 0,
//             left: 0,
//             right: 0,
//             bottom: 0
//         }}>
//             <div className="bg-white rounded-2xl shadow-2xl p-12 w-full max-w-xl">
//                 <h1 className="text-xl font-normal text-gray-800 text-center mb-8">
//                     Authorization
//                 </h1>

//                 <div className="space-y-5">
//                     <div>
//                         <input
//                             type="email"
//                             placeholder="Email"
//                             value={email}
//                             onChange={(e) => setEmail(e.target.value)}
//                             onKeyPress={handleKeyPress}
//                             className="w-full px-5 py-3.5 text-base text-gray-800 border-2 border-gray-300 rounded-full outline-none focus:border-blue-600 transition-colors duration-200"
//                         />
//                     </div>

//                     <div>
//                         <input
//                             type="password"
//                             placeholder="Password"
//                             value={password}
//                             onChange={(e) => setPassword(e.target.value)}
//                             onKeyPress={handleKeyPress}
//                             className="w-full px-5 py-3.5 text-base text-gray-800 border-2 border-gray-300 rounded-full outline-none focus:border-blue-600 transition-colors duration-200"
//                         />
//                     </div>

//                     <button
//                         onClick={handleSignIn}
//                         disabled={loading || !email || !password}
//                         className={`w-full py-3.5 text-sm font-semibold text-white rounded-full uppercase tracking-wider transition-colors duration-200 ${loading || !email || !password
//                             ? 'bg-blue-400 cursor-not-allowed'
//                             : 'bg-blue-600 hover:bg-blue-700 cursor-pointer'
//                             }`}
//                     >
//                         {loading ? 'SIGNING IN...' : 'SIGN IN'}
//                     </button>
//                 </div>

//                 {message && (
//                     <div
//                         className={`mt-5 px-4 py-3 rounded-lg text-sm text-center ${isError
//                             ? 'bg-red-50 text-red-700'
//                             : 'bg-green-50 text-green-700'
//                             }`}
//                     >
//                         {message}
//                     </div>
//                 )}

//                 <p className="mt-6  text-center text-sm text-gray-600">
//                     Don't have an account?{' '}
//                     <a href="#" className="text-blue-600 font-medium no-underline hover:underline">
//                         Sign Up
//                     </a>
//                 </p>
//             </div>
//         </div>
//     );
// }

import React, { useState } from 'react';

export default function SignIn() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');
    const [isError, setIsError] = useState(false);
    const [loading, setLoading] = useState(false);

    // Backend API URL - Update this to your backend URL
    const API_URL = 'http://localhost:4000';

    const handleSignIn = async () => {
        setLoading(true);
        setMessage('');

        try {
            const response = await fetch(`${API_URL}/api/signin`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    email: email,
                    password: password
                })
            });

            const data = await response.json();

            if (data.success) {
                setIsError(false);
                setMessage(data.message);
            } else {
                setIsError(true);
                setMessage(data.message);
            }
        } catch (err) {
            setIsError(true);
            setMessage('Cannot connect to server. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter' && email && password) {
            handleSignIn();
        }
    };

    return (
        <div className="min-h-screen min-w-full flex items-center justify-center p-4" style={{
            background: 'linear-gradient(135deg, #0066FF 0%, #00A3FF 100%)',
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0
        }}>
            <div className="bg-white rounded-2xl shadow-2xl p-12 w-full max-w-xl">
                <h1 className="text-2xl font-normal text-gray-800 text-center mb-8">
                    Authorization
                </h1>

                <div className="space-y-5">
                    <div>
                        <input
                            type="email"
                            placeholder="Email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            onKeyPress={handleKeyPress}
                            className="w-full px-5 py-3.5 text-base text-gray-800 border-2 border-gray-300 rounded-full outline-none focus:border-blue-600 transition-colors duration-200"
                        />
                    </div>

                    <div>
                        <input
                            type="password"
                            placeholder="Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            onKeyPress={handleKeyPress}
                            className="w-full px-5 py-3.5 text-base text-gray-800 border-2 border-gray-300 rounded-full outline-none focus:border-blue-600 transition-colors duration-200"
                        />
                    </div>

                    <button
                        onClick={handleSignIn}
                        disabled={loading || !email || !password}
                        className={`w-full py-3.5 text-sm font-semibold text-white rounded-full uppercase tracking-wider transition-colors duration-200 ${loading || !email || !password
                            ? 'bg-blue-400 cursor-not-allowed'
                            : 'bg-blue-600 hover:bg-blue-700 cursor-pointer'
                            }`}
                    >
                        {loading ? 'SIGNING IN...' : 'SIGN IN'}
                    </button>
                </div>

                {message && (
                    <div
                        className={`mt-5 px-4 py-3 rounded-lg text-sm text-center ${isError
                            ? 'bg-red-50 text-red-700'
                            : 'bg-green-50 text-green-700'
                            }`}
                    >
                        {message}
                    </div>
                )}

                <p className="mt-6 text-left text-sm text-gray-600">
                    Don't have an account?{' '}
                    <a href="#" className="text-blue-600 font-medium no-underline hover:underline">
                        Sign Up
                    </a>
                </p>
            </div>
        </div>
    );
}