import { useEffect, useState } from 'react';

const AllManagement = () => {
    const [managements, setManagements] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchManagements = async () => {
            try {
                const response = await fetch('https://techbazar24-server.vercel.app/managements');
                if (!response.ok) {
                    throw new Error('Failed to fetch management data');
                }
                const data = await response.json();
                setManagements(data);
                setLoading(false);
            } catch (err) {
                setError(err.message);
                setLoading(false);
            }
        };

        fetchManagements();
    }, []);

    if (loading) {
        return <div className="text-center py-8">Loading management profiles...</div>;
    }

    if (error) {
        return <div className="text-center py-8 text-red-500">Error: {error}</div>;
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold text-center mb-8">Management Team</h1>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {managements.map((management) => (
                    <div key={management._id} className="bg-white rounded-lg shadow-md overflow-hidden">
                        <div className="p-6">
                            <div className="flex justify-center mb-4">
                                <img 
                                    src={management.imageUrl} 
                                    alt={management.name} 
                                    className="w-32 h-32 rounded-full object-cover border-4 border-gray-200"
                                />
                            </div>
                            <h2 className="text-xl dark:text-slate-800 font-bold text-center mb-2">{management.name}</h2>
                            <p className="text-gray-600 text-center mb-4">{management.position}</p>
                            
                            <div className="mb-4">
                                <p className="text-gray-700 mb-2"><span className="font-semibold">Email:</span> {management.email}</p>
                                <p className="text-gray-700 mb-2"><span className="font-semibold">Phone:</span> {management.phone}</p>
                                <p className="text-gray-700"><span className="font-semibold">Bio:</span> {management.bio}</p>
                                <p className="text-gray-700"><span className="font-semibold">User Roll:</span> {management.userRoll?management.userRoll:""}</p>
                            </div>
                            
                            <div className="flex justify-center space-x-4 mt-4">
                                {management.socialLinks?.linkedin && (
                                    <a href={management.socialLinks.linkedin} target="_blank" rel="noopener noreferrer">
                                        <span className="text-blue-600 hover:text-blue-800">LinkedIn</span>
                                    </a>
                                )}
                                {management.socialLinks?.twitter && (
                                    <a href={management.socialLinks.twitter} target="_blank" rel="noopener noreferrer">
                                        <span className="text-blue-400 hover:text-blue-600">Twitter</span>
                                    </a>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default AllManagement;