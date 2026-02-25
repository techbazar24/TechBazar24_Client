import React from 'react';

const ServiceSelector = ({ onServiceSelect, selectedService }) => {
  const services = [
    { 
      id: 1,
      name: 'Application Development',
      description: 'We build custom applications tailored to your business needs.'
    },
    { 
      id: 2,
      name: 'Digital Transformation',
      description: 'Modernize your business processes with our digital expertise.'
    },
    { 
      id: 3,
      name: 'Cloud Solutions',
      description: 'Scalable and secure cloud solutions for your business.'
    },
    { 
      id: 4,
      name: 'IT Consulting',
      description: 'Expert IT consulting to align technology with your goals.'
    }
  ];

  return (
    <div className="w-[75%] mx-auto p-4">
      <h2 className="text-2xl font-bold text-[#0C9DCA] dark:text-blue-300 text-center mb-6">Select a Service</h2>
      
      <div className="flex flex-col gap-4">
        {services.map((service) => (
          <div
            key={service.id}
            onClick={() => onServiceSelect(service)}
            className={`p-6 rounded-lg border cursor-pointer transition-all duration-200 border-none ${
              selectedService?.id === service.id
                ? 'bg-[#0C9DCA] shadow-gray-600 shadow-md text-white'
                : 'bg-white text-gray-500 hover:border-gray-200 hover:shadow-gray-600 shadow-md'
            }`}
          >
            <h3 className={`text-lg ${selectedService?.id === service.id
            ?
            "text-white"
            :
            "text-[#0C9DCA]"}  font-semibold mb-2`}>{service.name}</h3>
            <p className="text-sm">{service.description}</p>
          </div>
        ))}
      </div>

      {selectedService && (
        <div className="mt-6 p-4 bg-gray-50 rounded-lg">
          <p className="text-gray-600">
            Selected: <span className="font-medium text-[#0C9DCA]">{selectedService.name}</span>
          </p>
        </div>
      )}
    </div>
  );
};

export default ServiceSelector;