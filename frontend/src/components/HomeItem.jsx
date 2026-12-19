/* eslint-disable react/prop-types */
import { useNavigate } from 'react-router-dom';
import { ExternalLink } from 'lucide-react';

export default function HomeComp({ CurrentPrice, DiscountRate, OldPrice, PostDate, ProductAbout, ProductTitle, id, imgUrl, ProductUrl }) {
    const navigate = useNavigate();

    const handleRedirect = () => {
        window.location.href = ProductUrl;
    };

    return (
        <div
            className="w-full bg-white border border-neutral-200/80 hover:border-neutral-300 rounded-2xl p-5 transition-colors duration-200 cursor-pointer"
            onClick={() => navigate(`/${id}`)}
        >
            <div className="flex flex-col gap-3">
                <div className="flex items-start gap-4 md:gap-5">
                    <img
                        src={imgUrl}
                        alt={ProductTitle}
                        className="w-24 h-24 md:w-28 md:h-28 rounded-xl object-cover bg-neutral-50 shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-base md:text-lg text-neutral-900 leading-snug line-clamp-2">
                            {ProductTitle}
                        </h3>
                        <div className="mt-2 flex flex-wrap items-center gap-2.5">
                            {CurrentPrice && (
                                <span className="text-primary-600 font-bold text-xl">₹{CurrentPrice}</span>
                            )}
                            {OldPrice && (
                                <span className="line-through text-neutral-400 text-sm">₹{OldPrice}</span>
                            )}
                            {DiscountRate && DiscountRate !== '0%' && (
                                <span className="bg-emerald-50 text-emerald-700 px-2.5 py-0.5 rounded-full text-xs font-semibold">
                                    {DiscountRate} OFF
                                </span>
                            )}
                        </div>
                        <p className="text-sm text-neutral-600 mt-2 line-clamp-2 hidden lg:block">
                            {ProductAbout}
                        </p>
                    </div>
                </div>

                <p className="text-sm text-neutral-600 line-clamp-2 lg:hidden">
                    {ProductAbout}
                </p>

                <div className="flex items-center justify-between pt-2 border-t border-neutral-100">
                    <span className="text-xs text-neutral-400">{PostDate}</span>
                    {ProductUrl && (
                        <button
                            type="button"
                            className="inline-flex items-center gap-1.5 rounded-xl bg-neutral-900 hover:bg-primary-600 px-4 py-2 text-xs md:text-sm text-white font-semibold transition-colors duration-200"
                            onClick={(event) => {
                                event.stopPropagation();
                                handleRedirect();
                            }}
                        >
                            View Deal
                            <ExternalLink className="w-3.5 h-3.5" />
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}
