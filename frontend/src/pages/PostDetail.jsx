import { useEffect, useState, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ExternalLink, Calendar, ArrowLeft } from "lucide-react";
import axios from "axios";
import { navbarContext } from "../context/NavbarContext";
import TopPosts from "../components/TopPosts";
import { Helmet } from "react-helmet-async";

import RelatedPosts from "../components/RelatedPosts";

import TopPostsShimmer from "../components/ShimmerUIs/ShimmerTopPostsComp";
import ShimmerPostDetailComp from "../components/ShimmerUIs/ShimmerPostDetailComp";


function PostDetail() {
  const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;
  const [post, setPost] = useState({});
  const [childrenData, setChildrenData] = useState([]);
  const [showCustomBar, setShowCustomBar] = useState(false);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState([]);
  const { id } = useParams();
  const { isNavbarVisible, setnavOverlayVisibleItems } =
    useContext(navbarContext);
  const navigate = useNavigate();

  useEffect(() => {
    console.log(isNavbarVisible ? "navbar is visible" : "navbar not visible");
    setShowCustomBar(!isNavbarVisible);
  }, [isNavbarVisible]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    const fetchData = async () => {
      setLoading(true);
      try {
        const postResponse = await axios.get(`${BACKEND_URL}/posts/${id}`);
        const postData = postResponse.data.data;
        setPost(postData);

        const categoryFromPost = postData?.Category || [];
        setCategory(categoryFromPost);

        setnavOverlayVisibleItems({
          productUrl: postData?.ProductUrl ? true : false,
          oldPrice: postData?.OldPrice ? true : false,
          newPrice: postData?.CurrentPrice ? true : false,
        });

        const blocksResponse = await axios.get(`${BACKEND_URL}/blocks/${id}`);
        setChildrenData(blocksResponse.data.data);
      } catch (err) {
        console.error("Error fetching post data:", err);
        // Check if it's a 404 error or network error
        if (err.response?.status === 404) {
          navigate("/404", { replace: true });
        } else {
          // For other errors, still redirect to 404 but log the error
          console.error("Unexpected error:", err);
          navigate("/404", { replace: true });
        }
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id, navigate, BACKEND_URL, setnavOverlayVisibleItems]);

  const {
    CurrentPrice,
    PostDate,
    OldPrice,
    ProductTitle,
    DiscountRate,
    ProductAbout,
    imgUrl,
    ProductUrl,
  } = post;

  const handleRedirect = () => {
    window.location.href = ProductUrl;
  };

  return (
    <div className="bg-gradient-to-br from-neutral-50 to-white min-h-screen">
      {loading ? (
        <div className="flex justify-center h-screen">
          <div>
          <ShimmerPostDetailComp/>
          </div>
          <div className="hidden px-8 lg:block">
            <h2 className="text-2xl my-6">Top Offers</h2>
            <TopPostsShimmer />
          </div>
        </div>
      ) : (
        <div className="bg-white min-h-screen">
          {showCustomBar && (ProductUrl || CurrentPrice || OldPrice) && (
            <div className="custom-bar-overlay fixed w-full bg-white/95 backdrop-blur-md h-16 flex justify-between items-center px-6 md:px-10 top-0 z-20 border-b border-neutral-200/80">
              <div className="hidden sm:block font-semibold text-neutral-900 truncate max-w-md">
                {ProductTitle}
              </div>
              <div className="custom-bar ml-auto">
                <div className="flex items-center gap-4">
                  {OldPrice && (
                    <span className="line-through text-neutral-400 text-sm">₹{OldPrice}</span>
                  )}
                  {CurrentPrice && (
                    <span className="font-bold text-xl text-primary-600">₹{CurrentPrice}</span>
                  )}
                  {ProductUrl && (
                    <button
                      className="inline-flex items-center gap-2 rounded-xl bg-primary-600 hover:bg-primary-700 px-5 py-2 text-sm text-white font-semibold transition-all duration-200 shadow-sm hover:shadow"
                      onClick={handleRedirect}
                    >
                      View Deal
                      <ExternalLink className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}
          <div className="container mx-auto px-6 py-8 max-w-7xl">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="inline-flex items-center gap-2 text-sm font-medium text-neutral-500 hover:text-neutral-900 mb-6 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to deals
            </button>
            <div className="flex flex-col lg:flex-row gap-8">
            <Helmet>
              <title>{ProductTitle} - Rupay Savvy</title>
              <meta name="description" content={ProductAbout} />
              <meta property="og:title" content={`${ProductTitle} - Rupay Savvy`} />
              <meta property="og:description" content={ProductAbout} />
              <meta property="og:type" content="article" />
              <meta property="og:url" content={`https://rupaysavvy.bysaurav.com/${id}`} />
              <meta property="og:image" content={imgUrl} />
              <meta name="twitter:card" content="summary_large_image" />
              <meta name="twitter:title" content={`${ProductTitle} - Rupay Savvy`} />
              <meta name="twitter:description" content={ProductAbout} />
              <meta name="twitter:image" content={imgUrl} />
              <link rel="canonical" href={`https://rupaysavvy.bysaurav.com/${id}`} />

              {/* Structured Data for Product */}
              <script type="application/ld+json">
                {JSON.stringify({
                  "@context": "https://schema.org/",
                  "@type": "Product",
                  "name": ProductTitle,
                  "description": ProductAbout,
                  "image": imgUrl,
                  "offers": {
                    "@type": "Offer",
                    "price": CurrentPrice,
                    "priceCurrency": "INR",
                    "availability": "https://schema.org/InStock",
                    "url": ProductUrl
                  },
                  "brand": {
                    "@type": "Brand",
                    "name": "Rupay Savvy"
                  }
                })}
              </script>
            </Helmet>
              {/* Main Product Section */}
              <div className="flex-1">
                <div className="pb-10 mb-10 border-b border-neutral-200/80">
                  <div className="flex flex-col md:flex-row gap-8 md:gap-10 items-start">
                    <div className="w-full md:w-2/5 bg-neutral-50 rounded-2xl overflow-hidden">
                      <img
                        src={imgUrl}
                        alt={`${ProductTitle} - Product Image`}
                        className="w-full h-64 md:h-80 object-cover"
                        loading="lazy"
                      />
                    </div>
                    <div className="w-full md:w-3/5 space-y-5">
                      <div>
                        <h1 className="text-2xl md:text-4xl font-display font-bold text-neutral-900 mb-4 leading-tight tracking-tight">
                          {ProductTitle}
                        </h1>
                        <div className="flex flex-wrap items-center gap-3 mb-5">
                          {CurrentPrice && (
                            <div className="text-3xl font-bold text-primary-600">
                              ₹{CurrentPrice}
                            </div>
                          )}
                          {OldPrice && (
                            <div className="text-lg line-through text-neutral-400">
                              ₹{OldPrice}
                            </div>
                          )}
                          {DiscountRate !== "0%" && (
                            <div className="bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full text-xs font-semibold">
                              {DiscountRate} OFF
                            </div>
                          )}
                        </div>
                        <p className="text-base text-neutral-600 leading-relaxed">
                          {ProductAbout}
                        </p>
                      </div>
                      {ProductUrl && (
                        <div className="pt-2">
                          <button
                            className="inline-flex items-center gap-2 rounded-xl bg-neutral-900 hover:bg-primary-600 px-7 py-3.5 text-white font-semibold transition-colors duration-200"
                            onClick={handleRedirect}
                          >
                            View Deal
                            <ExternalLink className="w-4 h-4" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                {/* Product Details Content */}
                <div>
                  <div className="flex items-center mb-6 pb-4 border-b border-neutral-100">
                    <div className="flex items-center gap-2 text-neutral-500">
                      <Calendar className="w-4 h-4" />
                      <span className="text-sm">Published</span>
                      <span className="text-sm font-medium text-neutral-800">
                        {PostDate && !isNaN(new Date(PostDate).getTime())
                          ? new Date(PostDate).toLocaleDateString("en-GB", {
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                            })
                          : ""}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-4 text-neutral-700 leading-relaxed text-[15.5px]">
              {childrenData.map((item, index) => {
                const color = item?.annotations?.color || "black";

                if (
                  item.type === "paragraph" &&
                  item?.value?.includes("&DATE")
                ) {
                  const formattedDate =
                    PostDate && !isNaN(new Date(PostDate).getTime())
                      ? new Date(PostDate).toLocaleDateString("en-GB", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })
                      : new Date().toLocaleDateString("en-GB", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        });
                  item.value = item.value.replace(
                    "&DATE",
                    `<strong>${formattedDate}</strong>`
                  );
                }

                if (item.type === "heading_1") {
                  return (
                    <h2
                      className="text-2xl font-display font-bold text-neutral-900 pt-5 pb-1 tracking-tight"
                      style={{
                        color:
                          color === "default" ? undefined : color || undefined,
                      }}
                      key={index}
                    >
                      {item.value}
                    </h2>
                  );
                }

                if (item.href) {
                  return (
                    <div key={index} className="pl-4 border-l-2 border-primary-200 py-0.5">
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary-600 hover:text-primary-700 font-medium underline underline-offset-2"
                      >
                        {item.value}
                      </a>
                    </div>
                  );
                }

                if (color === "green") {
                  return (
                    <div key={index} className="flex items-start gap-2.5 text-emerald-700 font-medium">
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                      <span>{item.value}</span>
                    </div>
                  );
                }

                if (color === "red") {
                  return (
                    <div key={index} className="flex items-start gap-2.5 text-rose-700 font-medium">
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-rose-500 shrink-0" />
                      <span>{item.value}</span>
                    </div>
                  );
                }

                switch (item.type) {
                  case "heading_2":
                  case "heading_3":
                  case "heading_4":
                  case "heading_5":
                  case "heading_6":
                    return (
                      <h3
                        className="text-xl font-display font-semibold text-neutral-900 pt-4 pb-1 tracking-tight"
                        key={index}
                      >
                        {item.value}
                      </h3>
                    );
                  case "bulleted_list_item":
                    return (
                      <div key={index} className="flex items-start gap-2.5 pl-1">
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-neutral-400 shrink-0" />
                        <span>{item.value}</span>
                      </div>
                    );
                  case "numbered_list_item":
                    return (
                      <div key={index} className="flex items-start gap-2.5 pl-1">
                        <span className="text-xs font-semibold text-neutral-400 mt-1 shrink-0">•</span>
                        <span>{item.value}</span>
                      </div>
                    );
                  case "paragraph": {
                    if (!item?.value?.trim()) return null;
                    const textWithLinksHighlighted = item.value.replace(
                      /(https?:\/\/[^\s]+)/g,
                      '<a href="$1" target="_blank" rel="noopener noreferrer" class="text-primary-600 underline underline-offset-2">$1</a>'
                    );
                    return (
                      <p
                        key={index}
                        className="text-neutral-700 leading-relaxed"
                        dangerouslySetInnerHTML={{
                          __html: textWithLinksHighlighted,
                        }}
                      />
                    );
                  }
                  default:
                    return null;
                }
                    })}
                    {ProductUrl && (
                      <div className="mt-8 lg:hidden">
                        <button
                          className="inline-flex items-center justify-center gap-2 rounded-xl bg-neutral-900 hover:bg-primary-600 px-7 py-3.5 w-full text-white font-semibold transition-colors duration-200"
                          onClick={handleRedirect}
                        >
                          View Deal
                          <ExternalLink className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Sidebar */}
              <div className="lg:w-80">
                <TopPosts />
              </div>
            </div>

            {/* Tags Section */}
            {category.length > 0 && (
              <div className="pt-8 mt-8 border-t border-neutral-200/80">
                <h2 className="text-xl font-display font-bold text-neutral-900 mb-4">Product Tags</h2>
                <div className="flex flex-wrap gap-2.5">
                  {category.map((cat, index) => (
                    <span
                      key={index}
                      className="px-3.5 py-1.5 bg-neutral-100 text-neutral-700 rounded-full text-xs font-medium hover:bg-neutral-200 transition-colors duration-200"
                    >
                      #{cat}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Related Products Section */}
            {category.length > 0 && (
              <div className="container mx-auto px-6 pb-8">
                <RelatedPosts category={category} excludeId={id} />
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default PostDetail;
