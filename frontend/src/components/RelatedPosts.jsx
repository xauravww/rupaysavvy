import React, { useEffect, useState } from 'react';
import { ArrowRight, SearchX } from 'lucide-react';
import axios from 'axios';

import { useNavigate } from 'react-router-dom';
import Loader from './Loader/Loader';

const RelatedPosts = ({ category, excludeId }) => {
    const [relatedPosts, setRelatedPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        let isMounted = true; // Flag to check if component is mounted

        const fetchRelatedPosts = async () => {
            
            setLoading(true); // Set loading to true before fetching
            if(category==[]|| category.length==0) {
                setLoading(false)
                return
            }
            try {
                const response = await axios.post(`${import.meta.env.VITE_BACKEND_URL}/category`, { category: JSON.stringify(category), excludeId });
                console.log(response.data.data)
                if (isMounted) { 
                    setRelatedPosts(response.data.data);
                    setLoading(false);
                }
            } catch (error) {
                if (isMounted) {
                    setError(error);
                    setLoading(false);
                }
              
            }finally{
                setLoading(false);
            }
        };

        fetchRelatedPosts();

        return () => {
            isMounted = false; // Clean up function to prevent state updates on unmounted component
        };
    }, [category,excludeId]); // Include excludeId in dependency array if it affects fetching

    const handleNavigation = (id) => {
        navigate(`/${id}`);
        window.scrollTo(0, 0); // Scroll to top on navigation
    };

    if (loading) {
        return (
            <div className='min-h-[20vh] p-6'>
                <h2 className="text-2xl font-semibold mb-4">Related Posts</h2>
               <div className='flex flex-col justify-center items-center'>
               
               <div className='ml-5 mt-2'><Loader/></div>
               </div>
               
            </div>
        );
    }
    
    if (error) {
        return (
            <div className='min-h-[20vh]'>
                <h2 className="text-2xl font-semibold mb-4">Related Posts</h2>
                <div className='ml-5 mt-2'>Error fetching related posts.</div>
                <div className='ml-5 mt-2'>{JSON.stringify(error.response?.data || error.message)}</div>
            </div>
        );
    }

    return (
        <div className="pt-10 mt-10 border-t border-neutral-200/80">
            <div className="flex items-center justify-between mb-6">
                <div>
                    <span className="inline-block text-[11px] font-semibold uppercase tracking-wider text-primary-600 mb-1.5">
                        More Picks
                    </span>
                    <h2 className="text-2xl md:text-3xl font-display font-bold text-neutral-900 tracking-tight">Similar Products</h2>
                </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {relatedPosts.map(post => (
                    <div
                        key={post.id}
                        className="group bg-white rounded-2xl overflow-hidden hover:-translate-y-0.5 transition-all duration-200 cursor-pointer border border-neutral-200/80 hover:border-neutral-300 flex flex-col justify-between"
                        onClick={() => handleNavigation(post.id)}
                    >
                        <div className="relative overflow-hidden bg-neutral-50">
                            <img
                                src={post.imgUrl}
                                alt={post.title}
                                className="w-full h-44 object-cover group-hover:scale-[1.03] transition-transform duration-300"
                            />
                        </div>
                        <div className="p-5 flex-1 flex flex-col justify-between">
                            <h3 className="text-base font-semibold text-neutral-900 mb-3 line-clamp-2 group-hover:text-primary-600 transition-colors duration-200">
                                {post.title}
                            </h3>
                            <div className="flex items-center justify-between pt-2">
                                {post.price ? (
                                    <p className="text-lg font-bold text-primary-600">₹{post.price}</p>
                                ) : (
                                    <p className="text-sm text-primary-600 font-medium">Read More</p>
                                )}
                                <div className="w-8 h-8 bg-primary-50 border border-primary-100 rounded-full flex items-center justify-center group-hover:bg-primary-600 group-hover:border-primary-600 transition-colors duration-200">
                                    <ArrowRight className="w-4 h-4 text-primary-600 group-hover:text-white transition-transform duration-200 group-hover:translate-x-0.5" />
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
                {!relatedPosts.length && (
                    <div className="col-span-full text-center py-12">
                        <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-neutral-100 text-neutral-500 flex items-center justify-center">
                            <SearchX className="w-7 h-7" strokeWidth={1.75} />
                        </div>
                        <p className="text-neutral-500 text-base">No similar products found.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default RelatedPosts;
