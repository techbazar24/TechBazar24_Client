import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import {
    FiSmartphone, FiRepeat, FiEdit3, FiCpu
} from "react-icons/fi";
import {
    MdDevicesOther, MdSpeed, MdSecurity, MdShield, MdGavel,
    MdOutlineWarningAmber, MdPalette, MdUpdate,
    MdBusinessCenter, MdNetworkCheck, MdTimeline, MdStorage,
    MdDeveloperBoard, MdVisibility,
    MdOutlineDesignServices
} from "react-icons/md";
import {
    FaUserAlt, FaUsers, FaProjectDiagram, FaUserFriends,
    FaCloudUploadAlt, FaTools, FaTachometerAlt, FaHandshake
} from "react-icons/fa";
import {
    AiOutlineSafety, AiOutlineSetting, AiOutlineCode,
    AiOutlineCheckCircle, AiOutlineLock, AiOutlineAreaChart
} from "react-icons/ai";
import {
    BiBarChartSquare, BiGroup, BiGitMerge, BiBug,
    BiPhoneCall
} from "react-icons/bi";
import {
    BsDiagram3, BsCursor, BsGraphUpArrow
} from "react-icons/bs";
import {
    RiLoopRightLine, RiLightbulbFlashLine, RiRefreshLine,
    RiCheckboxCircleLine, RiCodeBoxLine
} from "react-icons/ri";
import { IoHardwareChipOutline } from "react-icons/io5";



const ExpertieseComponent = () => {





    const object = [
        {
            title: "Application Development",
            desc: "We transform ideas into successful apps that engage users and grow businesses. With expertise in iOS, Android, and cross-platform development, we bring innovative portable solutions to life. Trust our skilled developers to turn your vision into a high-performing, intuitive mobile app that solves real business challenges.",
            html: <> Development <br /> Application</>,
            position: 52,
            icons: [
                FiSmartphone,          // Tailored Apps
                MdDevicesOther,        // Cross-Platform Proficiency
                FaUserAlt,             // User-Centric Design
                MdSpeed,               // Scalability and Speed
                AiOutlineSafety,       // Secure and Compliant
                RiLoopRightLine        // Agile Development
            ],
            details: [
                {
                    name: "Tailored Apps",
                    detail: "We create custom apps tailored to your specific needs, ensuring seamless functionality and a personalized user experience"
                },
                {
                    name: "Cross-Platform Proficiency",
                    detail: "From iOS to Android, our developers have mastered cross-platform skills to deliver apps that work flawlessly across devices."
                },
                {
                    name: "User-Centric Design",
                    detail: "We prioritize intuitive interfaces that enhance usability and engagement for your audience."
                },
                {
                    name: "Scalability and Speed",
                    detail: "Our process emphasizes building apps that can scale with your business while maintaining optimal speed."
                },
                {
                    name: "Secure and Compliant",
                    detail: "We integrate robust security and ensure compliance with industry regulations, fostering trust."
                },
                {
                    name: "Agile Development",
                    detail: "Our agile approach means we adapt quickly to changing needs for a responsive, dynamic development process."
                }
            ]
        },
        {
            title: "Digital Transformation",
            desc: "Change is never easy, but it's necessary to stay relevant. With our digital world expertise, companies can jump confidently into the digital age, ready to succeed now and in the years to come. The future belongs to the bold!",
            html: <> formation <br />Trans <br />Digital</>,
            position: 41,
            icons: [
                RiLightbulbFlashLine,  // Strategic Vision
                FaUsers,               // Customer-Centric Solutions
                AiOutlineSetting,      // Process Optimization
                BiBarChartSquare,      // Data-Driven Insights
                MdSecurity,            // Cybersecurity and Compliance
                FiRepeat               // Agile Development
            ],
            details: [
                {
                    name: "Strategic Vision",
                    detail: "We help you define a clear and ambitious vision for your digital future. Our team collaborates with your stakeholders to set measurable goals and establish the roadmap for achieving them."
                },
                {
                    name: "Customer-Centric Solutions",
                    detail: "We utilize data analytics and user research to create digital solutions centered around your clients, aiming to boost engagement, satisfaction, and loyalty."
                },
                {
                    name: "Process Optimization",
                    detail: "Streamlining workflows and automating repetitive tasks can significantly boost efficiency. We identify areas for process optimization, enabling you to do more with fewer resources."
                },
                {
                    name: "Data-Driven Insights",
                    detail: "Our data gurus set up rock-solid analytics and reporting so you can keep all that valuable information. This gives you the power to make data-backed decisions with confidence."
                },
                {
                    name: "Cybersecurity and Compliance",
                    detail: "Staying on top of the latest security threats ain't easy. But it's our thing! So leave the heavy cybersecurity robbing to us while you focus on your core business."
                },
                {
                    name: "Agile Development",
                    detail: "To stay competitive, businesses must adapt quickly. Our agile development approach ensures rapid deployment and continuous improvement of digital solutions, keeping you ahead of the curve."
                }
            ]
        },
        {
            title: "Business Analysis",
            desc: "Businesses these days are navigating all kinds of tricky situations and landscapes. API Solutions is all about helping businesses make smart, data-driven decisions. Our expertise means we can optimize processes, boost efficiency, and help organizations achieve sustainable growth.",
            html: <> Analysis <br />Business</>,
            position: 52,
            icons: [
                AiOutlineAreaChart,    // Data-Driven Insights
                BsDiagram3,            // Strategic Planning
                FaProjectDiagram,      // Process Optimization
                MdOutlineWarningAmber, // Risk Assessment
                BiGroup,               // Stakeholder Collaboration
                RiRefreshLine          // Continuous Improvement
            ],
            details: [
                {
                    name: "Data-Driven Insights",
                    detail: "We dig into the numbers and pull out useful intel to help you make smart calls. Get the full picture of what's going on in your biz thanks to our advanced analytics."
                },
                {
                    name: "Strategic Planning",
                    detail: "Together we map out strategic plans tailored to your goals. We ensure you've got the optimal roadmap to maximize efficiency and support sustainable growth."
                },
                {
                    name: "Process Optimization",
                    detail: "Our analysts meticulously hunt down potential risks so we can tackle them proactively. We've got your back when it comes to safeguarding your operations and investments."
                },
                {
                    name: "Risk Assessment",
                    detail: "We foster collaboration with our inclusive approach, making sure everyone's aligned, from leaders to tech teams to key stakeholders."
                },
                {
                    name: "Stakeholder Collaboration",
                    detail: "We offer unique ideas to help you constantly enhance your business and stay ahead of the curve. Our aim? Keep you at the top of your industry!"
                },
                {
                    name: "Continuous Improvement",
                    detail: "Our agile approach means we adapt quickly to changing needs for a responsive, dynamic development process."
                }
            ]
        },
        {
            title: "Digital Product Design",
            desc: "Stand out digitally with our outstanding product design. Our team creates killer user experiences that effortlessly blend up-to-date function and aesthetics. Trust us to charm your audience and showcase your brand brilliance online.",
            html: <> Design <br />Product <br /> Digital</>,
            position: 41,
            icons: [
                MdOutlineDesignServices, // Strategic Vision
                FaUserFriends,           // Getting to Know Your Users
                FiEdit3,                 // Brainstorming and Testing Concepts
                MdPalette,               // Crafting Appealing and Aligned Visuals
                BsCursor,                // Bringing Ideas to Life Interactively
                AiOutlineCheckCircle     // Refining the Details
            ],
            details: [
                {
                    name: "Strategic Vision",
                    detail: "Our approach begins with a strategic vision, aligning your business goals with innovative digital designs that resonate with your target audience"
                },
                {
                    name: "Getting to Know Your Users",
                    detail: "We'll dive deep into understanding who your users are and what matters most to them through comprehensive research. This ensures we design products that truly resonate."
                },
                {
                    name: "Brainstorming and Testing Concepts",
                    detail: "Our team will brainstorm and prototype core features, collaborating together to shape experiences that align seamlessly with functionality. Testing concepts early allows us to validate that designs are on the right track."
                },
                {
                    name: "Crafting Appealing and Aligned Visuals",
                    detail: "With an eye for aesthetics, we'll meticulously craft visually appealing designs where each element aligns with and brings out the best in your brand. The result is an experience users simply delight in."
                },
                {
                    name: "Bringing Ideas to Life Interactively",
                    detail: "We'll build clickable prototypes that capture the product's flow and functionality. This allows you to visually walk through designs, ensuring they map to users' needs."
                },
                {
                    name: "Refining the Details",
                    detail: "Through iterative user testing and feedback, we'll continue refining designs until they're just right. Once complete, we'll deliver polished assets and work closely to ensure a smooth implementation that sets you up for ongoing success."
                }
            ]
        },
        {
            title: "Data Management",
            desc: "We know companies today are practically drowning in data. But how much are you really using it to drive smart decisions? That's where we come in. With us, you get secure, organized data storage, efficient processing, and most importantly powerful insights you can act on. We show even messy data can turn into clear competitive advantages sometimes!",
            html: <> Management <br />Data</>,
            position: 55,
            icons: [
                BiGitMerge,              // Data Integration Mastery
                MdStorage,               // Efficient Data Storage Solutions
                AiOutlineCode,           // Streamlined Data Processing
                MdShield,                // Comprehensive Data Security
                RiCheckboxCircleLine,    // Data Quality Assurance
                MdGavel                  // Data Governance Expertise
            ],
            details: [
                {
                    name: "Data Integration Mastery",
                    detail: "We know how to seamlessly bring all your different data sources together so you can get the full picture. Our integration expertise delivers smooth data flow for those critical holistic insights."
                },
                {
                    name: "Efficient Data Storage Solutions",
                    detail: "We implement robust systems to keep your data safe but still readily accessible when you need it. You can trust us to maintain data integrity and availability. You know it's crucial for operations!"
                },
                {
                    name: "Streamlined Data Processing",
                    detail: "Navigate complex data processing with ease. Our advanced tools and algorithms ensure efficient processing, transforming raw data into actionable insights for your business."
                },
                {
                    name: "Comprehensive Data Security",
                    detail: "We prioritize data security at every level. Our measures include encryption, access controls, and regular audits to safeguard your sensitive information against unauthorized access or breaches."
                },
                {
                    name: "Data Quality Assurance",
                    detail: "Garbage data leads to rubbish decisions, so we take care to ensure accuracy and reliability. Our QA process flags inconsistencies so we can fix them fast. You can be confident the data guiding your choices is solid."
                },
                {
                    name: "Data Governance Expertise",
                    detail: "We establish robust data governance frameworks, ensuring compliance and ethical use. Our expertise in regulatory standards guarantees that your data management aligns with industry best practices and legal requirements"
                }
            ]
        },
        {
            title: "IoT (Internet of Things)",
            desc: "IoT's potential is endless, but it can be tricky to utilize. We thrive on the challenge of turning complex connected ecosystems into an asset for your business. Our creative ways to apply next-gen technology like IoT will help you to drive real results. Consider us your IoT tour guides!",
            html: <>  Things <br /> of <br /> Internet <br />IoT</>,
            position: 32,
            icons: [
                IoHardwareChipOutline,   // End-to-End Solutions
                MdDeveloperBoard,        // IoT Platform Development
                FiCpu,                   // Device Integration
                BsGraphUpArrow,          // Data Analytics and Visualization
                AiOutlineLock,           // Security and Privacy
                FaCloudUploadAlt         // IoT and Cloud Integration
            ],
            details: [
                {
                    name: "End-to-End Solutions",
                    detail: "We specialize in providing end-to-end IoT solutions, from concept development to deployment and ongoing support. Our comprehensive approach ensures seamless integration and effective implementation."
                },
                {
                    name: "IoT Platform Development",
                    detail: "Our team is IoT platform pros! We build robust, scalable IoT platforms that collect, analyze, and manage data, and empower you with real-time intel."
                },
                {
                    name: "Device Integration",
                    detail: "We easily integrate diverse sensors and devices so they can talk and share data smoothly. Compatibility and security included!"
                },
                {
                    name: "Data Analytics and Visualization",
                    detail: "We tap into advanced analytics and visualization techniques to extract useful info from IoT data. This helps guide better decisions and optimization."
                },
                {
                    name: "Security and Privacy",
                    detail: "Security and privacy are baked into all our solutions. We safeguard your devices and data against potential threats"
                },
                {
                    name: "IoT and Cloud Integration",
                    detail: "By integrating IoT solutions with reliable, scalable cloud platforms, we enable easy storage, processing, and access to data."
                }
            ]
        },
        {
            title: "DevOps",
            desc: "Get More Speed and Reliability with Our DevOps Skills. Our mad team has expertise in all industry-leading tools and methods! We also automate testing, deployment, and monitoring. This minimizes errors and boosts efficiency big time. We make sure your teams are working together like a well-oiled machine!",
            html: <>  DevOps</>,
            position: 67,
            icons: [
                FaTools,                // Continuous Integration and Deployment
                BiBug,                  // Automated Testing Solutions
                RiCodeBoxLine,          // Infrastructure as Code
                FaHandshake,            // Collaborative Culture
                MdTimeline,             // Monitoring and Analytics
                MdSecurity              // Security Integration
            ],

            details: [
                {
                    name: "Continuous Integration and Deployment",
                    detail: "We bring development and operations together to release software fast without sacrificing quality. Our DevOps approach is all about speed, collaboration, and automation."
                },
                {
                    name: "Automated Testing Solutions",
                    detail: "We implement continuous integration and deployment so you can rapidly release updates. Our automated testing solutions help detect bugs early when they're easiest to squash."
                },
                {
                    name: "Infrastructure as Code (IaC)",
                    detail: "We utilize Infrastructure as Code to automate management, making scaling a breeze. Consistency across environments? API Solutions is here thanks to our expertise!"
                },
                {
                    name: "Collaborative Culture",
                    detail: "Our DevOps strategy gets dev and ops teams working closely together. This collaboration accelerates the delivery pipeline big time."
                },
                {
                    name: "Monitoring and Analytics",
                    detail: "Plus, we integrate monitoring and analytics for real-time performance insights. That allows proactive optimizations to keep things running smoothly."
                },
                {
                    name: "Security Integration",
                    detail: "Security is top of mind too. We bake it into every stage of development to identify risks before they become headaches."
                }
            ]
        },
        {
            title: "IT Support & Maintenance",
            desc: "Reliable IT enables reliable business! Take the stress out of IT management as our comprehensive support provides the expertise and responsiveness you need to thrive in the digital age. Here for you when you need us - that's our commitment.",
            html: <>  Maintenance <br /> & <br /> Support <br />IT</>,
            position: 32,
            icons: [
                MdVisibility,           // Continuous Monitoring
                MdUpdate,               // Regular System Updates
                FaTachometerAlt,        // Performance Optimization
                MdBusinessCenter,       // Strategic IT Consultation
                BiPhoneCall,            // Efficient Remote Support
                MdNetworkCheck          // Proactive Network Management
            ],
            details: [
                {
                    name: "Continuous Monitoring",
                    detail: "Employing advanced tools, we continuously monitor the health and performance of your IT systems, proactively identifying potential issues before they escalate."
                },
                {
                    name: "Regular System Updates",
                    detail: "In the dynamic tech landscape, staying updated is crucial. We ensure your software, operating systems, and security protocols receive regular updates for peak performance and protection against emerging threats."
                },
                {
                    name: "Performance Optimization",
                    detail: "Conducting regular assessments, our team fine-tunes your systems and networks, optimizing efficiency and responsiveness."
                },
                {
                    name: "Strategic IT Consultation",
                    detail: "Beyond support and maintenance, we provide expert IT consultation tailored to align with your business goals and budget, empowering informed technology infrastructure decisions."
                },
                {
                    name: "Efficient Remote Support",
                    detail: "Leveraging remote capabilities, we swiftly troubleshoot and resolve IT issues, offering quick assistance regardless of your business's location, enhancing efficiency without the need for on-site visits."
                },
                {
                    name: "Proactive Network Management",
                    detail: "Our skilled professionals monitor your network continuously, ensuring optimal performance, security, and stability. We proactively identify potential issues, taking preventive measures to maintain uninterrupted operations."
                }
            ]
        }
    ]
    const location = useLocation();
    const [renderObject, setRenderObject] = useState({});

    useEffect(() => {
        if (location.pathname.includes("/application-development")) {
            setRenderObject(object[0]);
            console.log(renderObject);
        }
        else if (location.pathname.includes("/digital-transformation")) {
            setRenderObject(object[1]);
            console.log(renderObject);
        }
        else if (location.pathname.includes("/business-analysis")) {
            setRenderObject(object[2]);
            console.log(renderObject);
        }
        else if (location.pathname.includes("/digital-product-design")) {
            setRenderObject(object[3]);
            console.log(renderObject);
        }
        else if (location.pathname.includes("/data-management")) {
            setRenderObject(object[4]);
            console.log(renderObject);
        }
        else if (location.pathname.includes("/iot")) {
            setRenderObject(object[5]);
            console.log(renderObject);
        }
        else if (location.pathname.includes("/devops")) {
            setRenderObject(object[6]);
            console.log(renderObject);
        }
        else if (location.pathname.includes("/it-support")) {
            setRenderObject(object[7]);
            console.log(renderObject);
        }

    }, [location.pathname])

    const [isDarkMode, setIsDarkMode] = useState(false);

    useEffect(() => {
        // Check for dark mode preference
        const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
        setIsDarkMode(mediaQuery.matches);

        const handler = (e) => setIsDarkMode(e.matches);
        mediaQuery.addEventListener('change', handler);

        return () => mediaQuery.removeEventListener('change', handler);
    }, []);

    const backgroundStyle = {
        backgroundImage: `url('https://i.ibb.co.com/0pRbvBFS/pageBg.png')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
    };


    return (
        <div>
            <div className="w-full min-h-screen flex items-center lg:justify-start justify-center lg:px-32 px-5 lg:py-0 py-5" style={backgroundStyle} >
                <div className="w-[100%] p-8 space-y-10 rounded-lg flex lg:flex-row flex-col-reverse shadow-xl lg:h-[70vh] bg-blue-50 dark:bg-blue-800 bg-opacity-40 backdrop-blur-sm">
                    <div className='lg:w-[60%] space-y-6'>
                        <div className="filter drop-shadow-[2px_0px_2px_#fff]">
                            <h2 className="text-5xl mt-[10%] h-fit font-bold bg-gradient-to-b from-[#0C9DCA] to-[#0C9DCA] text-transparent bg-clip-text">
                                {renderObject.title}
                            </h2>
                        </div>
                        <p className="lg:w-[70%] text-xl mt-2 text-[#0C9DCA] dark:text-blue-200 space-grotesk">
                            {renderObject.desc}
                        </p>
                    </div>
                    <div className='relative'>
                        <img className='lg:w-[400px] w-[300px] rounded-2xl mx-auto drop-shadow-md' src="https://i.ibb.co.com/Q3PwtKg7/ex-robot1.png" alt="" />
                        <div
                            style={{ right: `${renderObject.position || 0}px` }}
                            className="[writing-mode:vertical-rl] [text-orientation:upright] absolute uppercase text-xl tracking-[-4px] drop-shadow-xl font-bold text-center text-white dark:text-blue-200 h-[240px] top-[93px]"
                        >
                            {renderObject.html}
                        </div>
                    </div>
                </div>
            </div>

            {/* Fixed details section */}
            <div className="container mx-auto bg-blue-50 dark:bg-blue-800 px-4 py-16">
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {renderObject.details?.map((item, index) => {
                        const IconComponent = renderObject.icons?.[index];
                        return (
                            <div key={index} className="bg-white dark:bg-blue-700 p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
                                <div className="flex items-center mb-4">
                                    {IconComponent && (
                                        <div className="text-3xl mr-4 p-2 rounded-full border-2 border-[#0C9DCA] dark:border-blue-200 shadow-md shadow-[#0C9DCA] dark:shadow-blue-900 text-[#0C9DCA] dark:text-blue-200">
                                            <IconComponent />
                                        </div>
                                    )}
                                    <h3 className="text-xl font-bold text-[#0C9DCA] dark:text-blue-200">{item.name}</h3>
                                </div>
                                <p className="text-gray-600 dark:text-blue-200">{item.detail}</p>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default ExpertieseComponent;