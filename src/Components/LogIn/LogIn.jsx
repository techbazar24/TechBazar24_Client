import { useContext } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import SocialLogIn from './SocialLogIn';
import { AuthContext } from '../Providers/AuthProviders';

const LogIn = () => {
    const { signIn } = useContext(AuthContext);
    const navigate = useNavigate();
    const location = useLocation();
    const from = location.state?.from?.pathname || "/";

    const handleLogin = event => {
        event.preventDefault();
        const form = event.target;
        const email = form.email.value;
        const password = form.password.value;

        signIn(email, password)
            .then(result => {
                Swal.fire({
                    title: "Welcome Back!",
                    text: "User Logged In Successfully!",
                    icon: "success"
                });
                navigate(from, { replace: true });
            })
            .catch(error => {
                Swal.fire({
                    title: "Login Failed",
                    text: error.message,
                    icon: "error"
                });
            });
    };

    return (
        <div className="min-h-screen">
            <div
                className="hero min-h-screen"
                style={{
                    backgroundImage: 'url(https://i.ibb.co.com/CLPcwy4/473161452-1099511868852354-2875339407424202466-n.jpg)'
                }}
            >
                <div className="hero-overlay bg-opacity-60 dark:bg-opacity-80"></div>
                <div className="hero-content text-center">
                    <div className="w-full max-w-md sm:max-w-lg md:w-[600px] bg-white/35 dark:bg-gray-800/70 backdrop-blur-sm rounded-xl my-8 sm:my-12 p-6 sm:p-8 transition-all duration-300">
                        <h2 className="my-4 text-3xl sm:text-4xl text-black dark:text-white font-semibold">
                            Log In to Your Account
                        </h2>
                        <form onSubmit={handleLogin} className="card-body p-0 sm:p-2">
                            <div className="form-control flex justify-center gap-4">
                                <label className="label">
                                    <span className="label-text text-lg sm:text-xl text-black dark:text-gray-300">Email  </span>
                                </label>
                                <input
                                    type="email"
                                    name="email"
                                    placeholder="Enter your email"
                                    className="input input-bordered text-lg sm:text-xl text-black dark:text-white bg-white/70 dark:bg-gray-700/80 border-gray-300 dark:border-gray-600"
                                    required
                                />
                            </div>
                            <div className="form-control flex justify-center gap-4 mt-4">
                                <label className="label">
                                    <span className="label-text text-lg sm:text-xl text-black dark:text-gray-300">Password  </span>
                                </label>
                                <input
                                    type="password"
                                    name="password"
                                    placeholder="Enter your password"
                                    className="input input-bordered text-lg sm:text-xl text-black dark:text-white bg-white/70 dark:bg-gray-700/80 border-gray-300 dark:border-gray-600"
                                    required
                                />
                                
                            </div>
                            <div className="mt-6">
                                <button
                                    type="submit"
                                    className="btn btn-primary w-full text-lg sm:text-xl hover:scale-[1.02] transition-transform"
                                >
                                    Log In
                                </button>
                            </div>
                            <div className="divider before:bg-gray-300 after:bg-gray-300 dark:before:bg-gray-500 dark:after:bg-gray-500 text-gray-600 dark:text-gray-400">
                                OR
                            </div>
                            <SocialLogIn />
                        </form>
                        <h3 className="mb-2 mt-4 text-lg sm:text-xl text-black dark:text-gray-300">
                            New Here?{" "}
                            <span className="font-bold hover:underline">
                                <Link to="/register-techbazar-rifat" className="text-primary dark:text-primary-300">
                                    Create New Account
                                </Link>
                            </span>
                        </h3>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LogIn;