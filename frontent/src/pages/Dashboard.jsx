import { useRef, useState, useEffect } from 'react';
import { Users, MailCheck, MousePointerClick, Activity, Zap, Target, BarChart3, Send, MessageSquare, Trash2 } from 'lucide-react';
import { mockStats } from '../data/mockData'; // We only need mockStats now, not mockCampaigns!
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

const Dashboard = () => {
    const containerRef = useRef(null);

    // --- STATE ---
    const [queryForm, setQueryForm] = useState({ name: '', email: '', message: '' });
    const [isSubmitted, setIsSubmitted] = useState(false);

    // New state for our real Database Campaigns
    const [campaigns, setCampaigns] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [stats, setStats] = useState({ totalSent: 0, activeSubscribers: 0, avgOpenRate: "0%", avgClickRate: "0%" });

    // --- FETCH REAL DATA ---
    useEffect(() => {
        const fetchData = async () => {
            try {
                // Fetch campaigns and stats concurrently
                const [campaignRes, statsRes] = await Promise.all([
                    fetch('http://localhost:9909/api/campaigns'),
                    fetch('http://localhost:9909/api/campaigns/stats')
                ]);

                const campaignResult = await campaignRes.json();
                const statsResult = await statsRes.json();

                if (campaignResult.success) setCampaigns(campaignResult.data);
                if (statsResult.success) setStats(statsResult.data);

            } catch (err) {
                console.error("Failed to fetch data:", err);
            } finally {
                setIsLoading(false);
            }
        };

        fetchData();
    }, []);

    // --- ANIMATIONS ---
    useGSAP(() => {
        gsap.from(".hero-text", { y: 30, opacity: 1, duration: 0.8, stagger: 0.2, ease: "power3.out" });
        gsap.from(".feature-card", {
            y: 50, opacity: 1, duration: 0.6, stagger: 0.15, ease: "back.out(1.5)",
            scrollTrigger: { trigger: ".features-section", start: "top 80%" }
        });
        gsap.from(".stat-card", {
            scale: 0.9, opacity: 1, duration: 0.5, stagger: 0.1,
            scrollTrigger: { trigger: ".stats-section", start: "top 85%" }
        });
        gsap.from(".slide-up-section", {
            y: 60, opacity: 1, duration: 0.8, stagger: 0.3, ease: "power2.out",
            scrollTrigger: { trigger: ".slide-up-section", start: "top 85%" }
        });
    }, { scope: containerRef });

    // --- QUERY SUBMISSION (Talking to Backend) ---
    const handleQuerySubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch('http://localhost:9909/api/queries', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(queryForm),
            });

            const data = await response.json();
            if (data.success) {
                setIsSubmitted(true);
                setQueryForm({ name: '', email: '', message: '' });
                setTimeout(() => setIsSubmitted(false), 3000);
            }
        } catch (error) {
            console.error('Error submitting query:', error);
            alert('Network error. Check if backend is running on 9909.');
        }
    };


    // --- DELETE CAMPAIGN ---
    const handleDeleteCampaign = async (id) => {
        // Add a confirmation dialog so users don't delete by accident
        if (!window.confirm("Are you sure you want to cancel and delete this campaign?")) return;

        try {
            const response = await fetch(`http://localhost:9909/api/campaigns/${id}`, {
                method: 'DELETE',
            });
            const result = await response.json();

            if (result.success) {
                // Remove it from the UI immediately without refreshing the page
                setCampaigns(campaigns.filter(campaign => campaign._id !== id));
            }
        } catch (error) {
            console.error("Error deleting campaign:", error);
        }
    };




    return (
        <div ref={containerRef} className="max-w-6xl mx-auto space-y-16 pb-16 text-gray-300">

            {/* 1. Hero / About Section */}
            <div className="hero-text text-center max-w-3xl mx-auto mt-8 space-y-4">
                <h1 className="text-4xl font-bold text-white tracking-tight">
                    Bridge the Gap Between <span className="text-blue-500">Data and Delivery</span>
                </h1>
                <p className="text-lg text-gray-400">
                    BridgeMail is an enterprise-grade email marketing engine. We provide the infrastructure
                    to design, schedule, and analyze high-volume campaigns without the technical overhead.
                </p>
            </div>

            {/* 2. How It Works Section */}
            <div className="features-section space-y-8">
                <div className="text-center hero-text">
                    <h2 className="text-2xl font-semibold text-white">How BridgeMail Works</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    <FeatureCard icon={<Zap className="text-yellow-400" size={28} />} title="1. Design" desc="Create responsive templates." />
                    <FeatureCard icon={<Target className="text-blue-400" size={28} />} title="2. Segment" desc="Target specific user demographics." />
                    <FeatureCard icon={<Send className="text-green-400" size={28} />} title="3. Automate" desc="Schedule campaigns." />
                    <FeatureCard icon={<BarChart3 className="text-purple-400" size={28} />} title="4. Analyze" desc="Track open rates and clicks." />
                </div>
            </div>

            {/* 3. Real-Time Stats (Now from MongoDB!) */}
            <div className="stats-section grid grid-cols-1 md:grid-cols-4 gap-6">
                <StatCard title="Total Campaigns" value={stats.totalSent.toLocaleString()} icon={<MailCheck className="text-blue-500" />} />
                <StatCard title="Avg Open Rate" value={stats.avgOpenRate} icon={<Activity className="text-green-500" />} />
                <StatCard title="Click Rate" value={stats.avgClickRate} icon={<MousePointerClick className="text-purple-500" />} />
                <StatCard title="Total Audience" value={stats.activeSubscribers.toLocaleString()} icon={<Users className="text-orange-500" />} />
            </div>

            {/* 4. LIVE Campaigns Table (Fetching from MongoDB) */}
            <div className="slide-up-section bg-[#1a1c23] rounded-xl shadow-lg border border-gray-800 overflow-hidden">
                <div className="p-6 border-b border-gray-800 flex justify-between items-center">
                    <h3 className="text-lg font-semibold text-white">Recent Campaigns</h3>
                    {isLoading && <span className="text-sm text-blue-400 animate-pulse">Syncing with database...</span>}
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse min-w-[800px]">
                        <thead>
                            <tr className="bg-[#13151a] text-gray-400 text-sm">
                                <th className="p-4 font-medium">Campaign Name</th>
                                <th className="p-4 font-medium">Status</th>
                                <th className="p-4 font-medium">Scheduled Date</th>
                                <th className="p-4 font-medium">Recipients</th>
                                <th className="p-4 font-medium text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-800">
                            {campaigns.length === 0 && !isLoading ? (
                                <tr>
                                    <td colSpan="4" className="p-8 text-center text-gray-500">
                                        No campaigns scheduled yet. Go to "New Campaign" to create one!
                                    </td>
                                </tr>
                            ) : (
                                campaigns.map((campaign) => (
                                    <tr key={campaign._id} className="hover:bg-[#22252e] transition-colors">
                                        <td className="p-4 font-medium text-gray-200">{campaign.name}</td>
                                        <td className="p-4">
                                            <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(campaign.status)}`}>
                                                {campaign.status}
                                            </span>
                                        </td>
                                        <td className="p-4 text-gray-400">
                                            {new Date(campaign.sendDate).toLocaleDateString()} at {new Date(campaign.sendDate).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                        </td>
                                        <td className="p-4 text-gray-400">{campaign.recipients.toLocaleString()}</td>
                                        <td className="p-4 text-right">
                                            <button
                                                onClick={() => handleDeleteCampaign(campaign._id)}
                                                className="p-2 text-gray-500 hover:text-red-500 hover:bg-red-500/10 rounded transition-colors"
                                                title="Delete Campaign"
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* 5. Support / Query Form */}
            <div className="slide-up-section bg-[#1a1c23] rounded-xl shadow-lg border border-gray-800 p-8 max-w-2xl mx-auto mt-12">
                <div className="flex items-center space-x-3 mb-6">
                    <MessageSquare className="text-blue-500" size={24} />
                    <h3 className="text-xl font-semibold text-white">System Queries & Support</h3>
                </div>

                {isSubmitted ? (
                    <div className="bg-green-500/10 border border-green-500/50 text-green-400 p-4 rounded-lg text-center font-medium">
                        Query submitted successfully to Database!
                    </div>
                ) : (
                    <form onSubmit={handleQuerySubmit} className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <input type="text" required className="w-full p-3 bg-[#13151a] border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-white transition-all" placeholder="Your Name" value={queryForm.name} onChange={(e) => setQueryForm({ ...queryForm, name: e.target.value })} />
                            </div>
                            <div>
                                <input type="email" required className="w-full p-3 bg-[#13151a] border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-white transition-all" placeholder="Email Address" value={queryForm.email} onChange={(e) => setQueryForm({ ...queryForm, email: e.target.value })} />
                            </div>
                        </div>
                        <div>
                            <textarea required rows="4" className="w-full p-3 bg-[#13151a] border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-white transition-all resize-none" placeholder="Describe your technical requirements..." value={queryForm.message} onChange={(e) => setQueryForm({ ...queryForm, message: e.target.value })}></textarea>
                        </div>
                        <button type="submit" className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors flex justify-center items-center">
                            <Send size={18} className="mr-2" /> Submit to Database
                        </button>
                    </form>
                )}
            </div>

        </div>
    );
};

// --- Sub-Components ---
const FeatureCard = ({ icon, title, desc }) => (
    <div className="feature-card bg-[#1a1c23] p-6 rounded-xl border border-gray-800 flex flex-col items-center text-center">
        <div className="p-4 bg-[#13151a] rounded-full mb-4">{icon}</div>
        <h4 className="text-white font-semibold mb-2">{title}</h4>
        <p className="text-sm text-gray-400 leading-relaxed">{desc}</p>
    </div>
);

const StatCard = ({ title, value, icon }) => (
    <div className="stat-card bg-[#1a1c23] p-6 rounded-xl border border-gray-800 flex items-center space-x-4">
        <div className="p-3 bg-[#13151a] rounded-lg">{icon}</div>
        <div>
            <p className="text-sm text-gray-400 font-medium">{title}</p>
            <h4 className="text-2xl font-bold text-white">{value}</h4>
        </div>
    </div>
);

const getStatusColor = (status) => {
    switch (status) {
        case 'Sent': return 'bg-green-500/10 text-green-400 border border-green-500/20';
        case 'Active': return 'bg-blue-500/10 text-blue-400 border border-blue-500/20';
        case 'Scheduled': return 'bg-purple-500/10 text-purple-400 border border-purple-500/20';
        case 'Draft': return 'bg-gray-500/10 text-gray-400 border border-gray-500/20';
        default: return 'bg-gray-500/10 text-gray-400 border border-gray-500/20';
    }
};

export default Dashboard;
