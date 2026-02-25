import React, { useState } from 'react';
import { useForm } from 'react-hook-form';

const AddProduct = () => {
  const { register, handleSubmit, reset, formState: { errors } } = useForm();
  const [technologies, setTechnologies] = useState([{ name: '', logo: '' }]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const handleTechnologyChange = (index, field, value) => {
    const updatedTechnologies = [...technologies];
    updatedTechnologies[index][field] = value;
    setTechnologies(updatedTechnologies);
  };

  const addTechnologyField = () => {
    setTechnologies([...technologies, { name: '', logo: '' }]);
  };

  const removeTechnologyField = (index) => {
    if (technologies.length > 1) {
      const updatedTechnologies = [...technologies];
      updatedTechnologies.splice(index, 1);
      setTechnologies(updatedTechnologies);
    }
  };

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    setSuccessMessage('');
    setErrorMessage('');
    
    try {
      const productData = {
        ...data,
        technologies: technologies.filter(tech => tech.name && tech.logo)
      };

      const response = await fetch('https://techbazar24-server.vercel.app/products', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(productData),
      });

      if (!response.ok) {
        throw new Error('Failed to add product');
      }

      const result = await response.json();
      setSuccessMessage('Product added successfully!');
      reset();
      setTechnologies([{ name: '', logo: '' }]);
    } catch (error) {
      console.error('Error adding product:', error);
      setErrorMessage('Failed to add product. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl bg-[#f6fbfeb0] my-12 mx-auto p-4 sm:p-6 lg:p-8  dark:bg-gray-800 rounded-lg shadow-md transition-colors duration-300">
      <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-6">Add New Product</h2>
      
      {/* Status Messages */}
      {successMessage && (
        <div className="mb-4 p-3 bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-100 rounded-md transition-colors duration-300">
          {successMessage}
        </div>
      )}
      
      {errorMessage && (
        <div className="mb-4 p-3 bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-100 rounded-md transition-colors duration-300">
          {errorMessage}
        </div>
      )}
      
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Product Title */}
        <div className="space-y-2">
          <label htmlFor="title" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Product Title*
          </label>
          <input
            id="title"
            type="text"
            {...register("title", { 
              required: "Title is required",
              minLength: {
                value: 3,
                message: "Title must be at least 3 characters"
              }
            })}
            className={`block w-full px-4 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 transition-all duration-200 ${
              errors.title 
                ? 'border-red-500 dark:border-red-400 bg-red-50 dark:bg-red-900/20' 
                : 'border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700'
            }`}
          />
          {errors.title && (
            <span className="text-sm text-red-600 dark:text-red-400">{errors.title.message}</span>
          )}
        </div>

        {/* Description */}
        <div className="space-y-2">
          <label htmlFor="description" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Description*
          </label>
          <textarea
            id="description"
            rows="4"
            {...register("description", { 
              required: "Description is required",
              minLength: {
                value: 10,
                message: "Description must be at least 10 characters"
              }
            })}
            className={`block w-full px-4 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 transition-all duration-200 ${
              errors.description 
                ? 'border-red-500 dark:border-red-400 bg-red-50 dark:bg-red-900/20' 
                : 'border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700'
            }`}
          />
          {errors.description && (
            <span className="text-sm text-red-600 dark:text-red-400">{errors.description.message}</span>
          )}
        </div>

        {/* Image URL */}
        <div className="space-y-2">
          <label htmlFor="image" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Image URL*
          </label>
          <input
            id="image"
            type="url"
            {...register("image", { 
              required: "Image URL is required",
              pattern: {
                value: /^(https?:\/\/).+$/i,
                message: "Please enter a valid URL starting with http:// or https://"
              }
            })}
            className={`block w-full px-4 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 transition-all duration-200 ${
              errors.image 
                ? 'border-red-500 dark:border-red-400 bg-red-50 dark:bg-red-900/20' 
                : 'border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700'
            }`}
            placeholder="https://example.com/image.jpg"
          />
          {errors.image && (
            <span className="text-sm text-red-600 dark:text-red-400">{errors.image.message}</span>
          )}
        </div>

        {/* Technologies */}
        <div className="space-y-3">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Technologies
          </label>
          <div className="space-y-3">
            {technologies.map((tech, index) => (
              <div key={index} className="flex flex-col sm:flex-row gap-3">
                <div className="flex-1 space-y-1">
                  <input
                    type="text"
                    placeholder="Technology name"
                    value={tech.name}
                    onChange={(e) => handleTechnologyChange(index, 'name', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-all duration-200"
                  />
                </div>
                <div className="flex-1 space-y-1">
                  <input
                    type="url"
                    placeholder="Logo URL"
                    value={tech.logo}
                    onChange={(e) => handleTechnologyChange(index, 'logo', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-all duration-200"
                    placeholder="https://example.com/logo.png"
                  />
                </div>
                <div className="flex items-center">
                  <button
                    type="button"
                    onClick={() => removeTechnologyField(index)}
                    className={`px-4 py-2 rounded-lg transition-colors duration-200 ${
                      technologies.length <= 1
                        ? 'bg-gray-200 dark:bg-gray-600 text-gray-500 dark:text-gray-400 cursor-not-allowed'
                        : 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 hover:bg-red-200 dark:hover:bg-red-900/40'
                    }`}
                    disabled={technologies.length <= 1}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
          <button
            type="button"
            onClick={addTechnologyField}
            className="mt-2 px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors duration-200 flex items-center gap-2"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clipRule="evenodd" />
            </svg>
            Add Technology
          </button>
        </div>

        {/* Custom ID */}
        <div className="space-y-2">
          <label htmlFor="id" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Custom ID (optional)
          </label>
          <input
            id="id"
            type="text"
            {...register("id")}
            className="block w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-all duration-200"
          />
        </div>

        {/* Submit Button */}
        <div className="pt-2">
          <button
            type="submit"
            className={`w-full px-6 py-3 rounded-lg text-white font-medium transition-colors duration-200 flex justify-center items-center gap-2 ${
              isSubmitting
                ? 'bg-blue-400 dark:bg-blue-500 cursor-not-allowed'
                : 'bg-blue-600 dark:bg-blue-700 hover:bg-blue-700 dark:hover:bg-blue-800'
            }`}
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Adding...
              </>
            ) : (
              <>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V7z" clipRule="evenodd" />
                </svg>
                Add Product
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddProduct;