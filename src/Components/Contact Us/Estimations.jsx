import React, { useState, useEffect } from 'react';

const Estimations = ({ object, id, onChange }) => {
    const { title, estimationfactors, timeframe } = object;
    const [checkedItems, setCheckedItems] = useState([]);

    const handleCheckboxChange = (item) => {
        if (timeframe) {
            // For timeframe, toggle the single selection
            setCheckedItems(prev => 
                prev.some(checkedItem => checkedItem.time === item.time) 
                    ? [] 
                    : [item]
            );
        } else {
            // For other sections, toggle the item in the array
            setCheckedItems(prev => 
                prev.some(checkedItem => checkedItem.name === item.name)
                    ? prev.filter(i => i.name !== item.name)
                    : [...prev, item]
            );
        }
    };

    const handleUncheckAll = () => {
        setCheckedItems([]);
    };

    useEffect(() => {
        // Notify parent component about changes
        onChange(checkedItems);
    }, [checkedItems, onChange]);

    return (
        <div>
            <div className='flex items-center gap-5'>
                <span className='lg:py-3 lg:px-5 px-2 lg:text-2xl text-xl text-[#0C9DCA] bg-[#c0e5f0] border-2 rounded border-[#585a66]'>{id + 1}</span>
                <p className='lg:text-2xl text-xl font-semibold text-[#0C9DCA] space-grotesk'>{title}</p>
                
            </div>
            <div className='grid lg:grid-cols-4 grid-cols-2 gap-y-10 my-10'>
                {estimationfactors.map((item, index) => {
                    const isChecked = checkedItems.some(checkedItem => 
                        timeframe ? checkedItem.time === item.time : checkedItem.name === item.name
                    );
                    
                    return (
                        <div
                            key={index}
                            className={`w-[150px] mx-auto h-[150px] flex flex-col justify-center items-center rounded bg-[#dde2f8] dark:bg-blue-200 relative shadow-xl border-2 ${isChecked ? "border-[#4758bc]" : "border-gray-400"}`}
                        >
                            <button
                                type="button"
                                onClick={() => handleCheckboxChange(item)}
                                className={`w-6 h-6 border-2 shadow-md absolute -top-2 -right-2 rounded-full flex items-center justify-center ${isChecked ? 'border-[#4758bc] bg-[#e5e9ff]' : 'border-none bg-gray-200'}`}
                                aria-label={`Toggle ${item.name || item.time}`}
                            >
                                {isChecked && (
                                    <svg className="w-3 h-3 text-green-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                    </svg>
                                )}
                            </button>
                            {timeframe ? (
                                <>
                                    <p className='text-[22px] text-[#0C9DCA] font-semibold '>{item.status}</p>
                                    <p className='text-xl text-red-400 font-semibold text-center'>{item.time}</p>
                                </>
                            ) : (
                                <>
                                    <img className='w-[35%]' src={item.image} alt={item.name} />
                                    <p className='text-xl text-[#0C9DCA] font-semibold text-center'>{item.name}</p>
                                </>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default Estimations;