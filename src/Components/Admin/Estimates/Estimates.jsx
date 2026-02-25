import { useEffect, useState } from 'react';

const Estimates = () => {
    const [estimates, setEstimates] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchEstimates = async () => {
            try {
                const response = await fetch('https://techbazar24-server.vercel.app/estimateRequests');
                if (!response.ok) {
                    throw new Error('Failed to fetch estimates');
                }
                const data = await response.json();
                setEstimates(data.data);
                setLoading(false);
            } catch (err) {
                setError(err.message);
                setLoading(false);
                console.error('Fetch error:', err);
            }
        };

        fetchEstimates();
    }, []);

    const handleDownload = async (fileId) => {
        try {
            const response = await fetch(`https://techbazar24-server.vercel.app/file/${fileId}`);
            if (!response.ok) {
                throw new Error('Failed to download file');
            }
            // The actual download is handled by the browser due to Content-Disposition header
        } catch (err) {
            console.error('Download error:', err);
            alert('Failed to download file');
        }
    };

    const formatDate = (dateObj) => {
        if (!dateObj) return 'N/A';

        // Handle both MongoDB extended JSON format and ISO string
        const date = dateObj.$date ?
            new Date(dateObj.$date.$numberLong || dateObj.$date) :
            new Date(dateObj);

        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');

        return `${year}-${month}-${day}`;
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center h-screen bg-[#f5f9ff]">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#0C9DCA]"></div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="bg-[#f5f9ff] min-h-screen p-8">
                <div className="bg-white p-6 rounded-lg shadow-md max-w-4xl mx-auto">
                    <p className="text-red-500 text-center text-lg">{error}</p>
                </div>
            </div>
        );
    }
    return (
        <div className="bg-[#f5f9ff] min-h-screen p-6">
            <div className="max-w-7xl mx-auto">
                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-4xl font-bold text-[#0C9DCA]">Estimate List</h1>
                    <div className="text-sm text-gray-500">
                        Total: <span className="font-semibold">{estimates.length}</span> requests
                    </div>
                </div>

                {estimates.length === 0 ? (
                    <div className="bg-white p-12 rounded-xl shadow-md text-center">
                        <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <h3 className="mt-2 text-lg font-medium text-gray-900">No estimate requests</h3>
                        <p className="mt-1 text-gray-500">There are currently no estimate requests to display.</p>
                    </div>
                ) : (
                    <div className="space-y-6">
                        {estimates.map((estimate) => (
                            <div key={estimate._id.$oid} className="bg-white rounded-xl shadow-md overflow-hidden p-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {/* Client Information */}
                                    <div>
                                        <h3 className="text-lg font-bold text-[#0C9DCA] mb-4">Client Information</h3>
                                        <div className="flex items-start">
                                            <div className="flex-shrink-0 h-10 w-10 rounded-full bg-[#0C9DCA] flex items-center justify-center text-white font-bold mr-4">
                                                {estimate.name.charAt(0).toUpperCase()}
                                            </div>
                                            <div>
                                                <p className="text-sm font-medium text-gray-900">
                                                    <span className="font-bold">Name:</span> {estimate.name}
                                                </p>
                                                <p className="text-sm text-gray-500 mt-1">
                                                    <span className="font-bold">Email:</span> {estimate.email}
                                                </p>
                                                <p className="text-sm text-gray-500 mt-1">
                                                    <span className="font-bold">Phone:</span> {estimate.phone}
                                                </p>
                                                <p className="text-sm text-gray-500 mt-1">
                                                    <span className="font-bold">Preferred Contact Time:</span> {estimate.contactTime}
                                                </p>
                                                <p className="text-sm text-gray-500 mt-1">
                                                    <span className="font-bold">Newsletter Subscription:</span> {estimate.newsletter ? 'Yes' : 'No'}
                                                </p>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Project Information */}
                                    <div>
                                        <h3 className="text-lg font-bold text-[#0C9DCA] mb-4">Project Information</h3>
                                        <p className="text-sm text-gray-900 mb-2">
                                            <span className="font-bold">Project Type:</span> {estimate.projectType}
                                        </p>
                                        <p className="text-sm text-gray-900 mb-2">
                                            <span className="font-bold">User Type:</span> {estimate.userType}
                                        </p>
                                        <p className="text-sm text-gray-900 mb-2">
                                            <span className="font-bold">Hiring Timeframe:</span> {estimate.hiringTimeframe}
                                        </p>
                                        {estimate.bio && (
                                            <div className="mt-2">
                                                <p className="text-sm font-bold text-gray-900">Project Description:</p>
                                                <p className="text-sm text-gray-500">{estimate.bio}</p>
                                            </div>
                                        )}
                                    </div>
                                </div>

                                {/* Challenges */}
                                {estimate.challenges?.length > 0 && (
                                    <div className="mt-6">
                                        <h3 className="text-lg font-bold text-[#0C9DCA] mb-2">Challenges</h3>
                                        <div className="flex flex-wrap gap-2">
                                            {estimate.challenges.map((challenge, index) => (
                                                <div key={index} className="flex items-center bg-blue-50 rounded px-3 py-1">
                                                    <img src={challenge.image} alt={challenge.name} className="w-4 h-4 mr-2" />
                                                    <span className="text-sm text-blue-800">{challenge.name}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {/* Existing Assets */}
                                {estimate.existingAssets?.length > 0 && (
                                    <div className="mt-6">
                                        <h3 className="text-lg font-bold text-[#0C9DCA] mb-2">Existing Assets</h3>
                                        <div className="flex flex-wrap gap-2">
                                            {estimate.existingAssets.map((asset, index) => (
                                                <div key={index} className="flex items-center bg-green-50 rounded px-3 py-1">
                                                    <img src={asset.image} alt={asset.name} className="w-4 h-4 mr-2" />
                                                    <span className="text-sm text-green-800">{asset.name}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}
                                {/* Attachment */}
                                {estimate.attachment && (
                                    <div className="mt-6">
                                        <h3 className="text-lg font-bold text-[#0C9DCA] mb-2">Attachment</h3>
                                        <button
                                            onClick={() => handleDownload(estimate.attachment)}
                                            className="text-sm bg-[#0C9DCA] text-white px-3 py-1 rounded hover:bg-[#0a8bb8] transition-colors"
                                        >
                                            Download Attachment
                                        </button>
                                    </div>
                                )}

                                <div className="mt-6 pt-4 border-t border-gray-200">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div>
                                            <p className="text-sm text-gray-500">
                                                <span className="font-bold">Created:</span> {formatDate(estimate.createdAt)}
                                            </p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-gray-500">
                                                <span className="font-bold">Last Updated:</span> {formatDate(estimate.lastUpdated)}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Estimates;