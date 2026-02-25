import React from "react";

const Values = () => {
    return (
        <div className="relative bg-sky-400/20 lg:mb-32 lg:h-auto">
            {/* Desktop/Layout (horizontal devices) */}
            <div className="hidden lg:block">
                <div className="w-full top-[10vw] absolute h-[30vw]">
                    <div className="absolute w-full h-full">
                        {/* 2nd layer */}
                        <div className="w-full flex absolute top-0 z-10 ">
                            <div className="w-[29.3vw] h-[30vw] rounded-full bg-gray-500/20" ></div>
                            <div className="w-[17.25vw] h-[30vw]" ></div>
                            <div className="w-[31vw] h-[30vw] rounded-full bg-gray-500/20" ></div>
                            <div className="w-[22.45vw] h-[30vw]" ></div>
                        </div>

                        {/* 1st layer */}
                        <div className="absolute top-0 w-full h-[50%] z-0 bg-sky-400/0"></div>

                        {/* 3rd layer - this will act as our clipping container */}
                        <div className="absolute bottom-0 z-20 w-full h-[50%] bg-white overflow-hidden">
                            {/* 4th layer - now contained within the 3rd layer */}
                            <div className="w-full flex absolute top-0" style={{ transform: 'translateY(-50%)' }}>
                                <div className="w-[22.45vw]  h-[30vw]" ></div>
                                <div className="w-[31.05vw] flex-grow  h-[30vw] rounded-full bg-gray-500/20" ></div>
                                <div className="w-[17.15vw]  h-[30vw]" ></div>
                                <div className="w-[29.35vw]  h-[30vw] rounded-full bg-gray-500/20" ></div>
                            </div>
                        </div>
                    </div>
                    {/* main circle container */}
                    <div className="w-full h-full grid grid-cols-4 relative top-0 z-50 px-7">
                        <div className="flex w-full justify-center items-center h-full">
                            <div className="w-[17vw] h-[17vw] shadow-[20px_30px_100px_rgba(0,0,0,0.8)] bg-gradient-to-l to-sky-700 to from-sky-400 rounded-full"></div>
                        </div>
                        <div className="flex w-full justify-center items-center h-full">
                            <div className="w-[17vw] h-[17vw] shadow-[20px_30px_100px_rgba(0,0,0,0.8)] bg-gradient-to-l to-sky-700 to from-sky-400 rounded-full"></div>
                        </div>
                        <div className="flex w-full justify-center items-center h-full">
                            <div className="w-[17vw] h-[17vw] shadow-[20px_30px_100px_rgba(0,0,0,0.8)] bg-gradient-to-l to-sky-700 to from-sky-400 rounded-full"></div>
                        </div>
                        <div className="flex w-full justify-center items-center h-full">
                            <div className="w-[17vw] h-[17vw] shadow-[20px_30px_100px_rgba(0,0,0,0.8)] bg-gradient-to-l to-sky-700 to from-sky-400 rounded-full"></div>
                        </div>
                    </div>
                </div>
                {/* text div - made responsive with vw units */}
                <div className="w-full h-[40vw] grid grid-cols-4 relative top-0 z-50 px-7">
                    <div className="h-full flex flex-col justify-end gap-[1.5vw] items-center pt-[3vw]">
                        <h2 className="text-white/50 text-[4vw] font-extrabold mb-[3vw]">01</h2>
                        <p className="text-white text-[2vw] mb-[1vw] text-center">Accepting <br /> Challenge</p>
                        <div className="w-[0.2vw] h-[5vw] bg-white mb-[0vw]"></div>
                        <p className="text-[1.2vw] text-center"><b>Result:</b> <br />
                            positive outcomes.</p>
                    </div>
                    <div className="h-full flex flex-col-reverse justify-end gap-[0.5vw] items-center pt-[5vw]">
                        <h2 className="text-white/50 text-[4vw] font-extrabold mt-[4vw]">02</h2>
                        <p className="text-white text-[2vw] mb-[1.5vw]">Act with <br /> Integrity</p>
                        <div className="w-[0.2vw] h-[5vw] bg-white mb-[1.5vw]"></div>
                        <p className="text-[1.2vw] text-center mt-[3.5vw]"><b>Result:</b> <br />
                            a virtuous cycle of trust, credibility, and positive relationships.</p>
                    </div>
                    <div className="h-full flex flex-col justify-end gap-[1.5vw] items-center pt-[4vw]">
                        <h2 className="text-white/50 text-[4vw] font-extrabold mb-[3vw]">03</h2>
                        <p className="text-white text-[2vw] mb-[1vw] text-center">Valuing <br /> Relationship</p>
                        <div className="w-[0.2vw] h-[5vw] bg-white"></div>
                        <p className="text-[1.2vw] text-center mb-[-2vw]"><b>Result:</b> <br />
                            strengthens teamwork and customer satisfaction.</p>
                    </div>
                    <div className="h-full flex flex-col-reverse justify-end gap-[0.5vw] items-center pt-[5vw]">
                        <h2 className="text-white/50 text-[4vw] font-extrabold mt-[4vw]">04</h2>
                        <p className="text-white text-[2vw] mb-[1.5vw] text-center">Winning <br /> Together</p>
                        <div className="w-[0.2vw] h-[5vw] bg-white mb-[1.5vw]"></div>
                        <p className="text-[1.2vw] text-center mt-[5vw]"><b>Result:</b> <br />
                            mutual understanding and shared success.</p>
                    </div>
                </div>
            </div>

            {/* Mobile Layout (vertical devices) */}
            <div className="block lg:hidden relative bg-sky-400/20 h-[100vh]">
                <div className="w-full absolute h-[100vh]">
                    <div className="absolute w-full h-full">
                        {/* 2nd layer - changed to flex-col */}
                        <div className="w-full flex flex-col items-center absolute top-[0vh] z-10 ">
                            <div className="h-[31.3vh] w-[30vh] rounded-full bg-gray-500/20" ></div>
                            <div className="h-[15.25vh] w-[30vh]" ></div>
                            <div className="h-[31vh] w-[30vh] rounded-full bg-gray-500/20" ></div>
                            <div className="h-[22.45vh] w-[30vh]" ></div>
                        </div>

                        {/* 1st layer */}
                        <div className="absolute top-0 w-[50vw] h-[100vh] z-0 bg-sky-400/0"></div>

                        {/* 3rd layer - this will act as our clipping container */}
                        <div className="absolute bottom-0 right-0 z-20 h-[100vh] w-[50vw] bg-white overflow-hidden">
                            {/* 4th layer - now contained within the 3rd layer - changed to flex-col */}
                            <div className="w-full flex flex-col items-center absolute top-[51vh] -left-[22vw]" style={{ transform: 'translateY(-50%)' }}>
                                <div className="h-[22.45vh] w-[30vh]" ></div>
                                <div className="h-[31.05vh] flex-grow w-[30vh] rounded-full bg-gray-500/20" ></div>
                                <div className="h-[15.15vh] w-[30vh]" ></div>
                                <div className="h-[31.35vh] w-[30vh] rounded-full bg-gray-500/20" ></div>
                            </div>
                        </div>
                    </div>
                    {/* main circle container - changed to grid-rows-4 */}
                    <div className="w-full h-full grid grid-cols-1 relative top-0 z-50 py-7">
                        <div className="flex w-full justify-center items-center h-full">
                            <div className="w-[17vh] h-[17vh] shadow-[20px_30px_100px_rgba(0,0,0,0.8)] bg-gradient-to-l to-sky-700 to from-sky-400 rounded-full"></div>
                        </div>
                        <div className="flex w-full justify-center items-center h-full">
                            <div className="w-[17vh] h-[17vh] shadow-[20px_30px_100px_rgba(0,0,0,0.8)] bg-gradient-to-l to-sky-700 to from-sky-400 rounded-full"></div>
                        </div>
                        <div className="flex w-full justify-center items-center h-full">
                            <div className="w-[17vh] h-[17vh] shadow-[20px_30px_100px_rgba(0,0,0,0.8)] bg-gradient-to-l to-sky-700 to from-sky-400 rounded-full"></div>
                        </div>
                        <div className="flex w-full justify-center items-center h-full">
                            <div className="w-[17vh] h-[17vh] shadow-[20px_30px_100px_rgba(0,0,0,0.8)] bg-gradient-to-l to-sky-700 to from-sky-400 rounded-full"></div>
                        </div>
                    </div>
                </div>
                {/* text div - changed to grid-rows-4 and vh units */}
                <div className="w-full h-[40vh] grid grid-cols-1 gap-[13vh] relative top-0 z-50 py-7">
                    <div className="h-full flex flex-row justify-end mt-[6vh] gap-[1.5vh] items-center pr-[13vh]">
                        <h2 className="text-white/50 text-[4vh] font-extrabold mr-[3vh]">01</h2>
                        <p className="text-white text-[2vh] mr-[1vh]">Accepting <br /> Challenge</p>
                        <div className="h-[0.2vh] w-[5vh] bg-white mr-[0vh]"></div>
                        <p className="text-[1.2vh]"><b>Result:</b> <br />
                            positive outcomes.</p>
                    </div>
                    <div className="h-full flex flex-row-reverse justify-end mt-[4vh] gap-[0.5vh] items-center pl-[5vh]">
                        <h2 className="text-white/50 text-[4vh] font-extrabold ml-[4vh]">02</h2>
                        <p className="text-white text-[2vh] mr-[1.5vh]">Act with <br /> Integrity</p>
                        <div className="h-[0.2vh] w-[5vh] bg-white mr-[1.5vh]"></div>
                        <p className="text-[1.2vh] ml-[3.5vh] w-[21vw]"><b>Result:</b> <br />
                            a virtuous cycle of trust, credibility, and positive relationships.</p>
                    </div>
                    <div className="h-full flex flex-row justify-end mt-[4vh] gap-[1.5vh] items-center pr-[7vh]">
                        <h2 className="text-white/50 text-[4vh] font-extrabold mr-[3vh]">03</h2>
                        <p className="text-white text-[2vh] ">Valuing <br /> Relationship</p>
                        <div className="h-[0.2vh] w-[5vh] bg-white mr-[1.5vw]"></div>
                        <p className="text-[1.2vh] mr-[-2vh] w-[21vw]"><b>Result:</b> <br />
                            strengthens teamwork and customer satisfaction.</p>
                    </div>
                    <div className="h-full flex flex-row-reverse justify-end mt-[3.5vh] gap-[0.5vh] items-center pl-[5vh]">
                        <h2 className="text-white/50 text-[4vh] font-extrabold ml-[7vw]">04</h2>
                        <p className="text-white text-[2vh] ml-[2vh]">Winning <br /> Together</p>
                        <div className="h-[0.3vh] w-[5vh] bg-white ml-[1.5vh]"></div>
                        <p className="text-[1.2vh] ml-[5vh] w-[17vw]"><b>Result:</b> <br />
                            mutual understanding and shared success.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Values;