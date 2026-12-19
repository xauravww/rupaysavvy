import { useContext, useEffect, useState, useRef } from "react";
import HomeComp from "../components/HomeItem";
import axios from "axios";
import TopPosts from "../components/TopPosts";
import { Helmet } from "react-helmet-async";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import ShimmerHomeComp from "../components/ShimmerUIs/ShimmerHomeComp";
import { searchContext } from "../context/SearchContext";
import { Element, animateScroll as scroll } from "react-scroll";
import FeaturesShowcase from "../components/FeaturesShowcase";
import { ArrowUp, SearchX, CheckCircle2, ArrowRight, Grid3x3 } from "lucide-react";

function Home() {
  const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;
  const [posts, setPosts] = useState([]);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [loading, setLoading] = useState(true);
  const [nextCursor, setNextCursor] = useState(null);
  const [showShimmer, setShowShimmer] = useState(false);
  const { searchQuery } = useContext(searchContext);

  const isLoadMoreAction = useRef(false);
  const prevPostCount = useRef(0);

  // --- MODIFIED: fetchData now uses the raw searchQuery for searching ---
  const fetchData = async (cursor = null, isLoadMore = false) => {
    // Search logic now relies on the raw searchQuery from the context
    const isSearching = !!searchQuery && !isLoadMore;

    setLoading(true);
    setShowShimmer(true);

    try {
      let response;

      if (isSearching) {
        response = await axios.get(`${BACKEND_URL}/search`, {
          params: { query: searchQuery },
        });
        setPosts(response.data.data);
        setNextCursor(response.data.nextCursor);
      } else {
        response = await axios.get(`${BACKEND_URL}/posts`, {
          params: { startCursor: cursor },
        });

        if (isLoadMore) {
          setPosts((prevPosts) => [...prevPosts, ...response.data.data]);
        } else {
          setPosts(response.data.data);
        }
        setNextCursor(response.data.nextCursor);
      }
    } catch (error) {
      console.log("Error fetching data:", error);
      toast.error("Error fetching data...");
    } finally {
      setLoading(false);
      setShowShimmer(false);
    }
  };

  // --- REFACTORED: This single useEffect now handles debouncing the API call ---
  // It listens for changes in the raw `searchQuery` and waits 500ms after
  // the user stops typing before calling `fetchData`.
  useEffect(() => {
    const handler = setTimeout(() => {
      // For a new search, we don't load more, so isLoadMore is false.
      fetchData(null, false);
    }, 500); // 500ms delay

    // Cleanup function to cancel the timer if the user types again
    return () => {
      clearTimeout(handler);
    };
  }, [searchQuery]); // The dependency is the raw search query from the input


  // This effect handles the smooth scrolling after data is loaded
  useEffect(() => {
    if (isLoadMoreAction.current) {
      const dealsContainer = document.getElementById('live-deals-container');
      if (dealsContainer) {
        const postElements = dealsContainer.querySelectorAll('[data-post-index]');
        const firstNewPost = postElements[prevPostCount.current];
        if (firstNewPost) {
          setTimeout(() => {
            const elementTop = firstNewPost.getBoundingClientRect().top + window.scrollY;
            window.scrollTo({
              top: elementTop - 100,
              behavior: 'smooth',
            });
          }, 100);
        }
      }
      isLoadMoreAction.current = false;
    }

    const isSearching = !!searchQuery;
    if (isSearching) {
        const dealsContainer = document.getElementById('live-deals-container');
        if (dealsContainer) {
            // This timeout ensures the scroll happens after the search results are rendered
            setTimeout(() => {
                const containerTop = dealsContainer.getBoundingClientRect().top + window.scrollY;
                window.scrollTo({
                    top: containerTop - 100,
                    behavior: 'smooth'
                });
            }, 100);
        }
    }
  }, [posts, searchQuery]); // depends on posts and the raw query

  const handleLoadMore = () => {
    if (nextCursor && !loading) {
      prevPostCount.current = posts.filter(p => p.Status === "LIVE").length;
      isLoadMoreAction.current = true;
      fetchData(nextCursor, true);
    }
  };
  
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setShowScrollTop(y > 280);
      setScrollProgress(docHeight > 0 ? Math.min(1, y / docHeight) : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const filteredPosts = posts.filter((post) => post.Status === "LIVE");

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-50 to-neutral-100">
      <Helmet>
        <title>Rupay Savvy - Best Deals &amp; Product Reviews in India</title>
        <meta
          name="description"
          content="Discover verified deals, honest product reviews, and real price drops across top Indian stores at Rupay Savvy."
        />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://rupaysavvy.bysaurav.com/" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Rupay Savvy - Best Deals &amp; Product Reviews in India" />
        <meta property="og:description" content="Discover verified deals, honest product reviews, and real price drops across top Indian stores." />
        <meta property="og:url" content="https://rupaysavvy.bysaurav.com/" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Rupay Savvy - Best Deals &amp; Product Reviews in India" />
        <meta name="twitter:description" content="Discover verified deals, honest product reviews, and real price drops across top Indian stores." />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            "name": "Rupay Savvy",
            "url": "https://rupaysavvy.bysaurav.com/",
            "description": "Verified deals, honest product reviews, and real price drops across top Indian stores."
          })}
        </script>
      </Helmet>

      {/* Hero Section */}
      <div className="bg-gradient-to-br from-primary-700 via-primary-600 to-sky-700 text-white py-20 md:py-24 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.08] pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[720px] h-[360px] bg-sky-300/20 blur-3xl rounded-full pointer-events-none" />
        <div className="container mx-auto px-6 text-center relative z-10">
          <h1 className="text-4xl md:text-6xl font-display font-bold mb-6 tracking-tight animate-fade-in">
            Find the Best Deals &amp; Save Money
          </h1>
          <p className="text-lg md:text-xl text-sky-100/90 mb-9 max-w-2xl mx-auto leading-relaxed animate-slide-up">
            Discover vetted products, read unbiased reviews, and catch price drops across top Indian stores.
          </p>
          <div className="flex flex-col sm:flex-row gap-3.5 justify-center items-center mb-14">
            <button
              type="button"
              onClick={() => document.getElementById('deals-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
              className="inline-flex items-center gap-2 bg-white text-primary-700 font-semibold py-3.5 px-7 rounded-xl hover:bg-sky-50 transition-all duration-200 shadow-lg hover:shadow-xl hover:-translate-y-0.5 cursor-pointer"
            >
              Browse Latest Deals
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => document.getElementById('features-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
              className="inline-flex items-center gap-2 border border-white/35 bg-white/10 backdrop-blur-sm text-white font-semibold py-3.5 px-7 rounded-xl hover:bg-white/20 transition-all duration-200 cursor-pointer"
            >
              <Grid3x3 className="w-4 h-4" />
              Why Rupay Savvy
            </button>
          </div>
          <div className="grid grid-cols-3 gap-6 max-w-xl mx-auto pt-8 border-t border-white/15">
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-white mb-0.5">1,250+</div>
              <div className="text-sky-100/80 text-xs md:text-sm">Active Deals</div>
            </div>
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-white mb-0.5">15K+</div>
              <div className="text-sky-100/80 text-xs md:text-sm">Happy Users</div>
            </div>
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-white mb-0.5">₹25L+</div>
              <div className="text-sky-100/80 text-xs md:text-sm">Money Saved</div>
            </div>
          </div>
        </div>
      </div>
      <div id="deals-section">
        <div className="bg-gradient-to-br from-neutral-50 to-white py-20">
          <div className="container mx-auto px-6">
            <div className="flex flex-col lg:flex-row gap-12">
              <div className="flex-1">
                <div className="mb-12 text-center lg:text-left">
                  <div className="inline-flex items-center gap-2 bg-primary-100 text-primary-700 px-4 py-2 rounded-full text-sm font-medium mb-4">
                    <span className="w-2 h-2 bg-primary-500 rounded-full animate-pulse"></span>
                    Live Deals
                  </div>
                  <h2 className="text-4xl md:text-5xl font-display font-bold text-neutral-900 mb-6 leading-tight">
                    Latest Deals &
                    <span className="text-primary-600"> Reviews</span>
                  </h2>
                  <p className="text-xl text-neutral-600 max-w-2xl leading-relaxed">
                    Discover handpicked deals and in-depth reviews from our expert team.
                    <span className="text-primary-600 font-medium"> Save more, shop smarter.</span>
                  </p>
                </div>
                <div id="live-deals-container" className="space-y-6">
                  {showShimmer ? (
                    Array.from({ length: 6 }).map((_, index) => (
                      <ShimmerHomeComp key={index} />
                    ))
                  ) : filteredPosts.length === 0 ? (
                    <div className="text-center py-16 px-6 bg-white rounded-2xl border border-neutral-200">
                      <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-neutral-100 text-neutral-500 flex items-center justify-center">
                        <SearchX className="w-7 h-7" strokeWidth={1.75} />
                      </div>
                      <h3 className="text-xl font-semibold text-neutral-800 mb-1.5">No posts found</h3>
                      <p className="text-neutral-500 text-sm">Try adjusting your search or check back later for new deals.</p>
                    </div>
                  ) : (
                    filteredPosts.map((post, index) => (
                      <div className="animate-fade-in" data-post-index={index} key={post.id}>
                        <HomeComp
                          CurrentPrice={post.CurrentPrice}
                          DiscountRate={post.DiscountRate}
                          Name={post.Name}
                          OldPrice={post.OldPrice}
                          PostDate={post.PostDate}
                          ProductAbout={post.ProductAbout}
                          ProductTitle={post.ProductTitle}
                          blockId={post.blockId}
                          id={post.id}
                          imgUrl={post.imgUrl}
                          ProductUrl={post.ProductUrl}
                        />
                      </div>
                    ))
                  )}

                  <div className="flex flex-col items-center gap-4 py-8">
                    {nextCursor && !loading && (
                      <button
                        onClick={handleLoadMore}
                        className="bg-primary-500 hover:bg-primary-600 text-white font-semibold py-3 px-8 rounded-xl transition-all duration-200 transform hover:scale-105 shadow-medium hover:shadow-large"
                      >
                        Load More Deals
                      </button>
                    )}
                    {!nextCursor && !loading && filteredPosts.length > 0 && (
                      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-neutral-100 border border-neutral-200 text-neutral-600 text-sm font-medium">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                        You&apos;re all caught up on the latest deals.
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* --- MODIFIED: Added responsive width and overflow classes --- */}
              <div className="lg:w-80 lg:flex-shrink-0">
                <TopPosts />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div id="features-section">
        <FeaturesShowcase />
      </div>
      <button
        type="button"
        aria-label="Scroll to top"
        title="Back to top"
        onClick={() => scroll.scrollToTop({ duration: 450, smooth: "easeInOutQuart" })}
        className={`fixed bottom-6 right-6 z-40 w-12 h-12 rounded-full bg-neutral-900/90 hover:bg-primary-600 text-white backdrop-blur-md shadow-lg hover:shadow-xl flex items-center justify-center transition-all duration-300 group ${
          showScrollTop
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 translate-y-3 pointer-events-none"
        }`}
      >
        <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 48 48">
          <circle
            cx="24"
            cy="24"
            r="22"
            fill="none"
            stroke="rgba(255,255,255,0.16)"
            strokeWidth="2"
          />
          <circle
            cx="24"
            cy="24"
            r="22"
            fill="none"
            stroke="#38bdf8"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray={138.23}
            strokeDashoffset={138.23 * (1 - scrollProgress)}
          />
        </svg>
        <ArrowUp className="w-4 h-4 relative z-10 transition-transform duration-200 group-hover:-translate-y-0.5" strokeWidth={2.25} />
      </button>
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
}

export default Home;
