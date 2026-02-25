import React, { useState } from 'react';
import Estimations from './Estimations';
import { ImAttachment } from "react-icons/im";

const EstimateProject = () => {
    const estimations = [
        {
            title: "What are your main challenges that we can help you with?",
            estimationfactors: [
                { name: "R&D", image: "https://apisolutionsltd.com/projectEstimateicon/r&d.svg" },
                { name: "Systems Architecture", image: "https://apisolutionsltd.com/projectEstimateicon/architecture.svg" },
                { name: "UI/UX", image: "https://apisolutionsltd.com/projectEstimateicon/ui-ux.svg" },
                { name: "Development", image: "https://apisolutionsltd.com/projectEstimateicon/development.svg" },
                { name: "QA", image: "https://apisolutionsltd.com/projectEstimateicon/qa.svg" },
                { name: "Integrations", image: "https://apisolutionsltd.com/projectEstimateicon/integration.svg" },
                { name: "Maintenance", image: "https://apisolutionsltd.com/projectEstimateicon/maintenance.svg" },
                { name: "Consultency", image: "https://apisolutionsltd.com/projectEstimateicon/consultancy.svg" },
            ]
        },
        {
            title: "I already have",
            estimationfactors: [
                { name: "Idea", image: "https://apisolutionsltd.com/projectEstimateicon/idea.svg" },
                { name: "Specifications", image: "https://apisolutionsltd.com/projectEstimateicon/specification.svg" },
                { name: "UI/UX", image: "https://apisolutionsltd.com/projectEstimateicon/ui-ux.svg" },
                { name: "Code", image: "https://apisolutionsltd.com/projectEstimateicon/code.svg" },
            ]
        },
        {
            title: "Timeframe",
            timeframe: true,
            estimationfactors: [
                { status: "Hiring", time: "Now" },
                { status: "Hiring Within", time: "1 Month" },
                { status: "Hiring Within", time: "3 Months" },
                { status: "Hiring Within", time: "Later" },
            ]
        }
    ];

    const [formData, setFormData] = useState({
        projectType: "",
        userType: "",
        contactTime: "",
        name: "",
        email: "",
        phone: "",
        bio: "",
        newsletter: false,
        challenges: [],
        existingAssets: [],
        hiringTimeframe: "",
        attachments: null
    });

    const [errors, setErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitSuccess, setSubmitSuccess] = useState(false);

    const handleEstimationChange = (index, selectedItems) => {
        if (index === 0) {
            setFormData(prev => ({ ...prev, challenges: selectedItems }));
        } else if (index === 1) {
            setFormData(prev => ({ ...prev, existingAssets: selectedItems }));
        } else if (index === 2 && selectedItems.length > 0) {
            setFormData(prev => ({ ...prev, hiringTimeframe: selectedItems[0].time }));
        }
    };

    const handleInputChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleFileChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            setFormData(prev => ({
                ...prev,
                attachments: e.target.files[0]
            }));
        }
    };

    const validateForm = () => {
        const newErrors = {};
        
        if (!formData.name.trim()) newErrors.name = "Name is required";
        if (!formData.email.trim()) {
            newErrors.email = "Email is required";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = "Please enter a valid email";
        }
        if (!formData.phone.trim()) newErrors.phone = "Phone is required";
        if (!formData.projectType) newErrors.projectType = "Project type is required";
        if (!formData.userType) newErrors.userType = "User type is required";
        if (!formData.contactTime) newErrors.contactTime = "Contact time is required";
        if (formData.challenges.length === 0) newErrors.challenges = "Please select at least one challenge";
        
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!validateForm()) {
            return;
        }

        setIsSubmitting(true);

        try {
            const formDataToSend = new FormData();
            
            formDataToSend.append('name', formData.name);
            formDataToSend.append('email', formData.email);
            formDataToSend.append('phone', formData.phone);
            formDataToSend.append('projectType', formData.projectType);
            formDataToSend.append('userType', formData.userType);
            formDataToSend.append('contactTime', formData.contactTime);
            formDataToSend.append('bio', formData.bio);
            formDataToSend.append('newsletter', formData.newsletter);
            formDataToSend.append('challenges', JSON.stringify(formData.challenges));
            formDataToSend.append('existingAssets', JSON.stringify(formData.existingAssets));
            formDataToSend.append('hiringTimeframe', formData.hiringTimeframe);
            if (formData.attachments) {
                formDataToSend.append('attachments', formData.attachments);
            }

            const response = await fetch('https://techbazar24-server.vercel.app/estimateProject', {
                method: 'POST',
                body: formDataToSend
            });

            if (!response.ok) {
                throw new Error(await response.text());
            }

            const result = await response.json();
            console.log('Submission successful:', result);
            setSubmitSuccess(true);
            
            // Reset form
            setFormData({
                projectType: "",
                userType: "",
                contactTime: "",
                name: "",
                email: "",
                phone: "",
                bio: "",
                newsletter: false,
                challenges: [],
                existingAssets: [],
                hiringTimeframe: "",
                attachments: null
            });
            
        } catch (error) {
            console.error('Submission error:', error);
            setErrors({
                ...errors,
                submit: "Failed to submit form. Please try again."
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    if (submitSuccess) {
        return (
            <div className="bg-blue-50 min-h-screen flex items-center justify-center">
                <div className="bg-white p-8 rounded-lg shadow-lg text-center max-w-md">
                    <svg className="w-16 h-16 text-green-500 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                    <h2 className="text-3xl font-bold text-green-600 mb-4">Thank You!</h2>
                    <p className="text-xl mb-6">Your project estimation has been submitted successfully.</p>
                    <p className="text-gray-600">We'll review your information and get back to you within 24 hours.</p>
                    <button 
                        onClick={() => setSubmitSuccess(false)}
                        className="mt-6 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-full"
                    >
                        Submit Another Request
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className='bg-[#ecf6fcb0] dark:bg-blue-50/0 py-20'>
            <div className='relative h-[155px] flex lg:justify-start justify-center items-center lg:ml-10'>
                <p className='font-extrabold uppercase text-[#DDDDDD] dark:text-blue-600 lg:text-[100px] text-[40px] h-[100px] lg:top-[-5px] top-[45px] lg:left-0 absolute m-0'>
                    Estimate Project</p>
                <h2 className='font-extrabold text-[#0C9DCA] dark:text-blue-200 lg:text-6xl text-[28px] absolute lg:pl-16 lg:tracking-normal tracking-widest'>
                    Estimate Project</h2>
            </div>
            
            <form onSubmit={handleSubmit} className='lg:mx-32 mx-5 py-10' encType="multipart/form-data">
                <div>
                    {estimations.map((item, index) => (
                        <Estimations 
                            key={index}
                            object={item} 
                            id={index}
                            onChange={(selectedItems) => handleEstimationChange(index, selectedItems)}
                        />
                    ))}
                </div>
                
                {errors.challenges && (
                    <p className="text-red-500 text-center -mt-5 mb-5">Please select at least one challenge</p>
                )}
                
                <div className='flex lg:flex-row flex-col justify-between'>
                    <div className='lg:w-[45%]'>
                        <div className='flex items-center gap-5'>
                            <span className='lg:py-3 lg:px-5 px-2 lg:text-2xl text-xl text-[#0C9DCA] bg-[#c0e5f0] border-2 rounded border-[#585a66]'>4</span>
                            <p className='lg:text-2xl text-xl font-semibold text-[#0C9DCA] space-grotesk'>Is this a new or existing project?</p>
                        </div>
                        <select 
                            name="projectType"
                            value={formData.projectType}
                            onChange={handleInputChange}
                            className="select select-bordered w-full h-16 my-5 text-xl"
                            required
                        >
                            <option value="" disabled>Choose an option</option>
                            <option value="Existing Project">Existing Project</option>
                            <option value="New Project">New Project</option>
                        </select>
                        {errors.projectType && <p className="text-red-500 -mt-4">{errors.projectType}</p>}
                    </div>
                    
                    <div className='lg:w-[45%]'>
                        <div className='flex items-center gap-5'>
                            <span className='lg:py-3 lg:px-5 px-2 lg:text-2xl text-xl text-[#0C9DCA] bg-[#c0e5f0] border-2 rounded border-[#585a66]'>5</span>
                            <p className='lg:text-2xl text-xl font-semibold text-[#0C9DCA] space-grotesk'>You Are</p>
                        </div>
                        <select 
                            name="userType"
                            value={formData.userType}
                            onChange={handleInputChange}
                            className="select select-bordered w-full h-16 my-5 text-xl"
                            required
                        >
                            <option value="" disabled>Choose an option</option>
                            <option value="Individual">Individual</option>
                            <option value="Company">Company</option>
                        </select>
                        {errors.userType && <p className="text-red-500 -mt-4">{errors.userType}</p>}
                    </div>
                </div>
                
                <div className='flex lg:flex-row flex-col justify-between mt-8'>
                    <div className='lg:w-[45%]'>
                        <div className='flex items-center gap-5'>
                            <span className='lg:py-3 lg:px-5 px-2 lg:text-2xl text-xl text-[#0C9DCA] bg-[#c0e5f0] border-2 rounded border-[#585a66]'>6</span>
                            <p className='lg:text-2xl text-xl font-semibold text-[#0C9DCA] space-grotesk'>Preferred Time For Contact</p>
                        </div>
                        <select 
                            name="contactTime"
                            value={formData.contactTime}
                            onChange={handleInputChange}
                            className="select select-bordered w-full h-16 my-5 text-xl"
                            required
                        >
                            <option value="" disabled>Choose an option</option>
                            <option value="Morning (9AM-12PM)">Morning (9AM-12PM)</option>
                            <option value="Afternoon (12PM-5PM)">Afternoon (12PM-5PM)</option>
                            <option value="Evening (5PM-9PM)">Evening (5PM-9PM)</option>
                        </select>
                        {errors.contactTime && <p className="text-red-500 -mt-4">{errors.contactTime}</p>}
                    </div>
                    
                    <div className='lg:w-[45%]'>
                        <div className='flex items-center gap-5'>
                            <span className='lg:py-3 lg:px-5 px-2 lg:text-2xl text-xl text-[#0C9DCA] bg-[#c0e5f0] border-2 rounded border-[#585a66]'>7</span>
                            <p className='lg:text-2xl text-xl font-semibold text-[#0C9DCA] space-grotesk'>Attach any relevant files</p>
                        </div>
                        <label className={`w-full flex flex-col justify-center items-center gap-2 font-semibold h-16 my-5 text-xl border-2 ${formData.attachments ? 'border-green-500' : 'border-gray-600 border-dashed'} rounded-lg cursor-pointer transition-colors`}>
                            <input 
                                type="file" 
                                onChange={handleFileChange}
                                className="hidden"
                                accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                            />
                            <div className="flex items-center">
                                <ImAttachment className="mr-2" />
                                <p>{formData.attachments ? formData.attachments.name : 'Click to upload files (PDF, DOC, JPG, PNG)'}</p>
                            </div>
                            {formData.attachments && (
                                <p className="text-sm text-gray-600 mt-1">
                                    {Math.round(formData.attachments.size / 1024)} KB - {
                                        formData.attachments.type.split('/')[1].toUpperCase()
                                    } file
                                </p>
                            )}
                        </label>
                        <button
                            type="button"
                            onClick={() => setFormData(prev => ({ ...prev, attachments: null }))}
                            disabled={!formData.attachments}
                            className={`text-red-500 text-sm ${!formData.attachments ? 'opacity-50 cursor-not-allowed' : 'hover:text-red-700'}`}
                        >
                            Remove file
                        </button>
                    </div>
                </div>
                
                <div className='flex lg:flex-row flex-col justify-between mt-8'>
                    <div className='lg:w-[45%]'>
                        <div className='flex items-center gap-5'>
                            <span className='lg:py-3 lg:px-5 px-2 lg:text-2xl text-xl text-[#0C9DCA] bg-[#c0e5f0] border-2 rounded border-[#585a66]'>8</span>
                            <p className='lg:text-2xl text-xl font-semibold text-[#0C9DCA] space-grotesk'>Your Contact Information</p>
                        </div>
                        <input 
                            type="text" 
                            name="name"
                            value={formData.name}
                            onChange={handleInputChange}
                            placeholder='Your Name *' 
                            className={`w-full px-5 h-16 my-5 text-xl outline-none border-2 rounded ${errors.name ? 'border-red-500' : 'focus:border-gray-500'}`} 
                        />
                        {errors.name && <p className="text-red-500 -mt-4">{errors.name}</p>}
                        
                        <input 
                            type="email" 
                            name="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            placeholder='Your Email *' 
                            className={`w-full px-5 h-16 my-5 text-xl outline-none border-2 rounded ${errors.email ? 'border-red-500' : 'focus:border-gray-500'}`} 
                        />
                        {errors.email && <p className="text-red-500 -mt-4">{errors.email}</p>}
                        
                        <input 
                            type="tel" 
                            name="phone"
                            value={formData.phone}
                            onChange={handleInputChange}
                            placeholder='Your Phone *' 
                            className={`w-full px-5 h-16 my-5 text-xl outline-none border-2 rounded ${errors.phone ? 'border-red-500' : 'focus:border-gray-500'}`} 
                        />
                        {errors.phone && <p className="text-red-500 -mt-4">{errors.phone}</p>}
                    </div>
                    
                    <div className='lg:w-[45%]'>
                        <div className='flex items-center gap-5'>
                            <span className='lg:py-3 lg:px-5 px-2 lg:text-2xl text-xl text-[#0C9DCA] bg-[#c0e5f0] border-2 rounded border-[#585a66]'>9</span>
                            <p className='lg:text-2xl text-xl font-semibold text-[#0C9DCA] space-grotesk'>Project Details</p>
                        </div>
                        <textarea
                            name="bio"
                            value={formData.bio}
                            onChange={handleInputChange}
                            placeholder="Tell us more about your project (requirements, goals, etc.)"
                            className="textarea textarea-bordered textarea-lg text-xl w-full h-[275px] lg:my-5"
                        ></textarea>
                    </div>
                </div>
                
                <div className="flex items-center p-2 mt-2 cursor-pointer" onClick={() => setFormData(prev => ({ ...prev, newsletter: !prev.newsletter }))}>
                    <div className={`w-6 h-6 border-2 rounded-full mr-2.5 flex items-center justify-center ${formData.newsletter ? 'border-green-700 bg-green-100' : 'border-gray-500'}`}>
                        {formData.newsletter && (
                            <svg className="w-3 h-3 text-green-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                            </svg>
                        )}
                    </div>
                    <div className="text-base text-wrap font-medium space-grotesk text-gray-600">
                        I want to receive a monthly tech newsletter
                    </div>
                </div>
                
                <div className="mt-10 text-center">
                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className={`relative overflow-hidden bg-blue-900/60 shadow-md text-white px-10 py-3 rounded-full transition-all duration-500 group ${isSubmitting ? 'opacity-70 cursor-not-allowed' : 'hover:shadow-lg'}`}
                    >
                        <span className='absolute inset-0 bg-gradient-to-br from-[#0C9DCA] to-blue-300/60 opacity-100 group-hover:opacity-0 transition-opacity duration-500' />
                        <span className='absolute inset-0 bg-gradient-to-br from-[#0C9DCA] to-blue-900/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500' />
                        <span className='relative z-10 text-xl flex items-center justify-center gap-2'>
                            {isSubmitting ? (
                                <>
                                    <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                    PROCESSING...
                                </>
                            ) : (
                                'SUBMIT REQUEST'
                            )}
                        </span>
                    </button>
                    
                    {errors.submit && (
                        <p className="text-red-500 mt-4">{errors.submit}</p>
                    )}
                </div>
            </form>
        </div>
    );
};

export default EstimateProject;