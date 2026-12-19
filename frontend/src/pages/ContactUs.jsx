import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import axios from 'axios';
import { Mail, Clock, Send } from 'lucide-react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Loader from '../components/Loader/Loader';

const ContactUsPage = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [query, setQuery] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const response = await axios.post(`${import.meta.env.VITE_BACKEND_URL}/queries`, { name, email, query });
            console.log('Form submitted:', response.data);
            toast.success('Query sent successfully!');
            // Clear the form fields
            setName('');
            setEmail('');
            setQuery('');
        } catch (error) {
            console.error('Error submitting form:', error);
            toast.error('Failed to send query. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-white">
            <Helmet>
                <title>Contact Us - Rupay Savvy</title>
                <meta name="description" content="Get in touch with Rupay Savvy for any queries, feedback, or support. We're here to help you with your shopping decisions and product recommendations." />
                <meta property="og:title" content="Contact Us - Rupay Savvy" />
                <meta property="og:description" content="Get in touch with Rupay Savvy for queries, feedback, or support." />
                <link rel="canonical" href="https://rupaysavvy.bysaurav.com/contact-us" />
            </Helmet>

            {/* Hero Section */}
            <div className="bg-gradient-to-br from-primary-700 via-primary-600 to-sky-700 text-white py-14 md:py-16">
                <div className="container mx-auto px-6 text-center">
                    <h1 className="text-3xl md:text-5xl font-display font-bold mb-3 tracking-tight">
                        Get in Touch
                    </h1>
                    <p className="text-base md:text-lg text-sky-100 max-w-2xl mx-auto">
                        Have questions about deals, products, or need support? We&apos;re here to help.
                    </p>
                </div>
            </div>

            <div className="container mx-auto px-6 py-12 max-w-6xl">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                    {/* Contact Form */}
                    <div className="lg:col-span-2">
                        <div className="bg-white rounded-2xl border border-neutral-200/80 p-6 md:p-8">
                            <h2 className="text-2xl font-display font-bold text-neutral-900 mb-2">Send us a Message</h2>
                            <p className="text-neutral-500 text-sm mb-7">We&apos;d love to hear from you. Send us a message and we&apos;ll respond as soon as possible.</p>

                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div>
                                    <label className="block text-neutral-700 font-semibold mb-2" htmlFor="name">
                                        Name *
                                    </label>
                                    <input
                                        type="text"
                                        id="name"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        className="w-full px-4 py-3 border border-neutral-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200"
                                        placeholder="Your full name"
                                        required
                                    />
                                </div>

                                <div>
                                    <label className="block text-neutral-700 font-semibold mb-2" htmlFor="email">
                                        Email *
                                    </label>
                                    <input
                                        type="email"
                                        id="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        className="w-full px-4 py-3 border border-neutral-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200"
                                        placeholder="your.email@example.com"
                                        required
                                    />
                                </div>

                                <div>
                                    <label className="block text-neutral-700 font-semibold mb-2" htmlFor="query">
                                        Message *
                                    </label>
                                    <textarea
                                        id="query"
                                        value={query}
                                        onChange={(e) => setQuery(e.target.value)}
                                        className="w-full px-4 py-3 border border-neutral-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200 h-32 resize-none"
                                        placeholder="Tell us about your query, feedback, or how we can help you..."
                                        required
                                    />
                                </div>

                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full inline-flex items-center justify-center gap-2 bg-neutral-900 hover:bg-primary-600 disabled:bg-neutral-400 text-white font-semibold py-3.5 px-6 rounded-xl transition-colors duration-200 disabled:cursor-not-allowed"
                                >
                                    <Send className="w-4 h-4" />
                                    {loading ? 'Sending...' : 'Send Message'}
                                </button>

                                {loading && (
                                    <div className="flex justify-center">
                                        <Loader/>
                                    </div>
                                )}
                            </form>
                        </div>
                    </div>

                    {/* Contact Info Sidebar */}
                    <div className="space-y-6">
                        <div className="bg-white rounded-2xl border border-neutral-200/80 p-6">
                            <h3 className="text-lg font-display font-bold text-neutral-900 mb-4">Contact Information</h3>
                            <div className="space-y-4">
                                <div className="flex items-start gap-3">
                                    <div className="w-9 h-9 rounded-lg bg-sky-50 text-sky-600 flex items-center justify-center shrink-0">
                                        <Mail className="w-4 h-4" />
                                    </div>
                                    <div>
                                        <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-0.5">Email</h4>
                                        <p className="text-sm font-medium text-neutral-800">rupaysavvy@gmail.com</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <div className="w-9 h-9 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                                        <Clock className="w-4 h-4" />
                                    </div>
                                    <div>
                                        <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-0.5">Response Time</h4>
                                        <p className="text-sm text-neutral-600">Typically within 24 hours</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="bg-neutral-50 border border-neutral-200/80 rounded-2xl p-6">
                            <h3 className="text-lg font-display font-bold text-neutral-900 mb-3">Quick Help</h3>
                            <div className="space-y-2.5 text-neutral-600 text-sm leading-relaxed">
                                <p>Looking for product recommendations? Include your budget and preferences.</p>
                                <p>Found a broken link or deal? Share the product name and we&apos;ll fix it quickly.</p>
                                <p>Want to suggest a product review? Let us know what you&apos;d like covered.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <ToastContainer
                position="bottom-right"
                autoClose={3000}
                hideProgressBar={false}
                newestOnTop
                closeOnClick
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="light"
            />
        </div>
    );
};

export default ContactUsPage;
