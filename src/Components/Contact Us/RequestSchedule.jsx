import React, { useState, useRef } from 'react';
import CalendarComponent from './CalendarComponent';
import TimeSlotSelector from './TimeSlotSelector';
import Info from './Info';
import { FaCalendarAlt, FaClock, FaInfoCircle } from 'react-icons/fa';
import ServiceSelector from './ServiceSelector';
import WhatHappensNext from './WhatHappensNext';

const RequestSchedule = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const sliderRef = useRef(null);

  // State for all form data
  const [formData, setFormData] = useState({
    selectedTime: null,
    name: '',
    number: '',
    budget: '',
    description: '',
    service: null
  });

  // Ref to access Calendar's selected date
  const calendarRef = useRef();

  const slides = [
    {
      component: <CalendarComponent ref={calendarRef} />,
      icon: <FaCalendarAlt />,
      validate: () => calendarRef.current?.getSelectedDate() !== undefined
    },
    {
      component: <TimeSlotSelector selectedTime={formData.selectedTime} onTimeSelect={handleTimeSelect} />,
      icon: <FaClock />,
      validate: () => formData.selectedTime !== null
    },
    {
      component: <Info
        onNameChange={(e) => setFormData({ ...formData, name: e.target.value })}
        onNumberChange={(e) => setFormData({ ...formData, number: e.target.value })}
        onBudgetChange={(e) => setFormData({ ...formData, budget: e.target.value })}
        onDescriptionChange={(e) => setFormData({ ...formData, description: e.target.value })}
      />,
      icon: <FaInfoCircle />,
      validate: () => formData.name.trim() !== '' && formData.number.trim() !== ''
    }
  ];

  // Handler for time selection
  function handleTimeSelect(time) {
    setFormData({ ...formData, selectedTime: time });
  }

  // Handler for service selection
  function handleServiceSelect(service) {
    setFormData({ ...formData, service });
  }

  const goToSlide = (index) => {
    if (index === currentSlide) return;
    setCurrentSlide(index);
  };

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (isSubmitting) return; // Prevent multiple submissions

    // Validate service first
    if (!formData.service) {
      alert('Please select a service first');
      return;
    }

    // Validate all slides in order
    for (let i = 0; i < slides.length; i++) {
      if (!slides[i].validate()) {
        goToSlide(i);
        alert(`Please complete all required fields in step ${i + 1}`);
        return;
      }
    }

    setIsSubmitting(true);

    try {
      // Prepare the data for submission
      const selectedDate = calendarRef.current?.getSelectedDate();

      const submissionData = {
        service: formData.service.name,
        date: selectedDate.toISOString().split('T')[0], // YYYY-MM-DD format
        time: formData.selectedTime,
        clientInfo: {
          name: formData.name,
          phone: formData.number,
        },
        budget: formData.budget,
        description: formData.description,
        createdAt: new Date().toISOString()
      };

      const response = await fetch('https://techbazar24-server.vercel.app/requestSchedule', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(submissionData),
      });

      if (!response.ok) {
        throw new Error(`Server responded with status ${response.status}`);
      }

      const result = await response.json();
      console.log('Submission successful:', result);

      // Show success message
      alert('Your request has been submitted successfully!');

      // Reset form
      resetForm();

    } catch (error) {
      console.error('Submission error:', error);
      alert(`Failed to submit: ${error.message}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setFormData({
      selectedTime: null,
      name: '',
      number: '',
      budget: '',
      description: '',
      service: null
    });
    setCurrentSlide(0);
    // If your CalendarComponent has a reset method:
    if (calendarRef.current?.resetDate) {
      calendarRef.current.resetDate();
    }
  };

  return (
    <div className='bg-blue-50 dark:bg-blue-50/0'>
      <div className='relative h-[155px] flex lg:justify-start justify-center items-center lg:ml-10'>
        <p className='font-extrabold uppercase text-[#DDDDDD] dark:text-blue-600 lg:text-[100px] text-[70px] h-[100px] lg:top-0 top-[20px] lg:left-0 absolute m-0'>
          Lets Talk!</p>
        <h2 className='font-extrabold text-[#0C9DCA] dark:text-blue-200 lg:text-6xl text-4xl absolute lg:pl-8 lg:tracking-normal tracking-wider'>
          Lets Talk!</h2>
      </div>
      <div className='grid lg:grid-cols-2 grid-cols-1'>
        <div className='flex justify-center items-center'>
          <ServiceSelector
            onServiceSelect={handleServiceSelect}
            selectedService={formData.service} // Pass the current selection
          />
        </div>
        <div className="relative h-screen w-fit overflow-y-hidden overflow-x-clip">
          {/* Navigation Dots */}
          <div className="absolute right-1 top-1/2 transform -translate-y-1/2 bg-gradient-to-br from-[#0C9DCA] to-[#0b799a] rounded-full shadow-black shadow-md z-20 flex flex-col items-center gap-4">
            {slides.map((slide, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`p-2 rounded-full transition-all ${currentSlide === index ? ' scale-125 text-white ' : 'text-[#ade6ff]'}`}
                aria-label={`Go to slide ${index + 1}`}
              >
                {React.cloneElement(slide.icon, {
                  size: 20,
                  className: currentSlide === index ? 'opacity-100 ' : 'opacity-70'
                })}
              </button>
            ))}
          </div>

          {/* Slider Container */}
          <div
            ref={sliderRef}
            className="h-fit transition-transform duration-500 ease-in-out"
            style={{ transform: `translateY(-${currentSlide * 100}vh` }}
          >
            {slides.map((slide, index) => (
              <div
                key={index}
                className="h-screen w-full flex items-center justify-center p-4"
              >
                <div className="w-full">
                  {slide.component}
                </div>
              </div>
            ))}
          </div>
          <div className="absolute bottom-10 right-10">
            <button
              onClick={handleSubmit}
              disabled={isSubmitting}
              className={`bg-[#0C9DCA] hover:bg-[#34d0ff] text-white font-bold py-3 px-6 rounded-full shadow-lg transition-all ${isSubmitting ? 'opacity-50 cursor-not-allowed' : ''
                }`}
            >
              {isSubmitting ? 'Submitting...' : 'Submit Request'}
            </button>
          </div>
        </div>
      </div>

      <WhatHappensNext></WhatHappensNext>
    </div>
  );
};

export default RequestSchedule;