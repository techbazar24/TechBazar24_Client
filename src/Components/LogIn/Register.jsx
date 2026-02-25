import { useContext } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate, useLocation } from "react-router-dom";
import Swal from "sweetalert2";
import useAxiosPublic from "../hooks/useAxiosPublic";
import { AuthContext } from "../Providers/AuthProviders";
import SocialLogIn from "./SocialLogIn";

const Register = () => {
    const { register, handleSubmit, reset, formState: { errors } } = useForm();
    const { createUser, updateUserProfile } = useContext(AuthContext);
    const navigate = useNavigate();
    const location = useLocation();
    const axiosPublic = useAxiosPublic();
    const from = location.state?.from?.pathname || "/";

    const onSubmit = data => {
        createUser(data.email, data.password)
            .then(result => {
                const loggedUser = result.user;
                console.log(loggedUser);
                updateUserProfile(data.name)
                    .then(() => {
                        const userInfo = {
                            name: data.name,
                            email: data.email,
                            
                        }
                        axiosPublic.post('/users', userInfo)
                            .then(res => {
                                if (res.data.insertedId) {
                                    reset();
                                    Swal.fire({
                                        title: "Congratulations!",
                                        text: "User Created Successfully!",
                                        icon: "success"
                                    });
                                    navigate(from, { replace: true });
                                }
                            })
                    })
                    .catch(error => {
                        Swal.fire({
                            title: "Error!",
                            text: error.message,
                            icon: "error"
                        });
                    });
            })
            .catch(error => {
                Swal.fire({
                    title: "Registration Failed",
                    text: error.message,
                    icon: "error"
                });
            });
    };

    return (
        <div className="min-h-screen bg-gray-100 dark:bg-gray-900">
            <div
                className="hero min-h-screen"
                style={{
                    backgroundImage: 'url(https://i.ibb.co.com/CLPcwy4/473161452-1099511868852354-2875339407424202466-n.jpg)',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center'
                }}
            >
                <div className="hero-overlay bg-opacity-60 dark:bg-opacity-80"></div>
                <div className="hero-content text-center">
                    <div className="w-full max-w-md md:max-w-lg lg:w-[650px] bg-white/80 dark:bg-gray-800/90 backdrop-blur-sm rounded-xl shadow-xl mx-4 my-8 transition-all duration-300">
                        <div className="p-6 md:p-8">
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white mb-6">
                                Create Your Account
                            </h2>

                            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                                {/* Name Field */}
                                <div className="form-control">
                                    <label className="label">
                                        <span className="label-text text-lg text-gray-700 dark:text-gray-300">Full Name</span>
                                    </label>
                                    <input
                                        type="text"
                                        {...register("name", { required: true })}
                                        placeholder="Enter your full name"
                                        className="input input-bordered w-full text-lg text-gray-800 dark:text-white bg-white/90 dark:bg-gray-700/90 border-gray-300 dark:border-gray-600"
                                    />
                                    {errors.name && (
                                        <span className="text-red-500 text-sm mt-1">Name is required</span>
                                    )}
                                </div>

                                {/* Email Field */}
                                <div className="form-control">
                                    <label className="label">
                                        <span className="label-text text-lg text-gray-700 dark:text-gray-300">Email Address</span>
                                    </label>
                                    <input
                                        type="email"
                                        {...register("email", { required: true })}
                                        placeholder="Enter your email"
                                        className="input input-bordered w-full text-lg text-gray-800 dark:text-white bg-white/90 dark:bg-gray-700/90 border-gray-300 dark:border-gray-600"
                                    />
                                    {errors.email && (
                                        <span className="text-red-500 text-sm mt-1">Email is required</span>
                                    )}
                                </div>

                                {/* Password Field */}
                                <div className="form-control">
                                    <label className="label">
                                        <span className="label-text text-lg text-gray-700 dark:text-gray-300">Password</span>
                                    </label>
                                    <input
                                        type="password"
                                        {...register("password", {
                                            required: true,
                                            minLength: 6,
                                            pattern: /(?=.*[A-Z])(?=.*[!@#$&*])(?=.*[0-9])/
                                        })}
                                        placeholder="Create a password"
                                        className="input input-bordered w-full text-lg text-gray-800 dark:text-white bg-white/90 dark:bg-gray-700/90 border-gray-300 dark:border-gray-600"
                                    />
                                    {errors.password?.type === 'required' && (
                                        <span className="text-red-500 text-sm mt-1">Password is required</span>
                                    )}
                                    {errors.password?.type === 'minLength' && (
                                        <span className="text-red-500 text-sm mt-1">Password must be 6+ characters</span>
                                    )}
                                    {errors.password?.type === 'pattern' && (
                                        <span className="text-red-500 text-sm mt-1">Password must include uppercase, number, and special character</span>
                                    )}
                                </div>

                                {/* Submit Button */}
                                <div className="form-control mt-8">
                                    <button
                                        type="submit"
                                        className="btn btn-primary text-lg font-semibold hover:bg-primary-700 dark:hover:bg-primary-600 transition-colors"
                                    >
                                        Register Now
                                    </button>
                                </div>

                                {/* Divider */}
                                <div className="divider before:bg-gray-300 after:bg-gray-300 dark:before:bg-gray-600 dark:after:bg-gray-600 text-gray-500 dark:text-gray-400">
                                    OR
                                </div>

                                {/* Social Login */}
                                <SocialLogIn />
                            </form>

                            {/* Login Link */}
                            <p className="mt-6 text-lg text-gray-700 dark:text-gray-300">
                                Already have an account?{" "}
                                <Link
                                    to="/login-techbazar-rifat"
                                    className="font-bold text-primary-600 dark:text-primary-400 hover:underline"
                                >
                                    Log In Now
                                </Link>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Register;