import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Percent, Clock, Zap, Gift } from 'lucide-react';
import { Link } from 'react-router-dom';

const promoOffers = [
  {
    id: 'p1',
    title: 'Flash Sale!',
    subtitle: 'Upto 50% off on Snacks & Beverages',
    discount: '50% OFF',
    code: 'FLASH50',
    validTill: 'Today Only',
    bgGradient: 'from-orange-500 to-red-500',
    icon: 'zap',
    link: '/offers',
  },
  {
    id: 'p2',
    title: 'Weekend Special',
    subtitle: 'Free delivery on all orders',
    discount: 'FREE DELIVERY',
    validTill: 'This Weekend',
    bgGradient: 'from-primary to-purple-600',
    icon: 'gift',
    link: '/offers',
  },
  {
    id: 'p3',
    title: 'New User Offer',
    subtitle: 'Flat ₹200 off on your first order',
    discount: '₹200 OFF',
    code: 'NEWUSER200',
    validTill: 'For New Users',
    bgGradient: 'from-emerald-500 to-teal-500',
    icon: 'percent',
    link: '/offers',
  },
  {
    id: 'p4',
    title: 'Limited Time Deal',
    subtitle: 'Buy 2 Get 1 Free on Atta & Dal',
    discount: 'BUY 2 GET 1',
    validTill: 'Limited Stock',
    bgGradient: 'from-blue-500 to-indigo-500',
    icon: 'clock',
    link: '/category/atta-flour',
  },
];

const iconMap = {
  percent: Percent,
  clock: Clock,
  zap: Zap,
  gift: Gift,
};

const PromoBannerCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % promoOffers.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const goToPrev = () => {
    setCurrentIndex((prev) => (prev - 1 + promoOffers.length) % promoOffers.length);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % promoOffers.length);
  };

  return (
    <div className="relative overflow-hidden rounded-2xl">
      {/* Slides Container */}
      <div
        className="flex transition-transform duration-500 ease-out"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {promoOffers.map((offer) => {
          const IconComponent = iconMap[offer.icon];
          return (
            <Link
              key={offer.id}
              to={offer.link}
              className={`relative w-full shrink-0 bg-gradient-to-r ${offer.bgGradient} p-6 sm:p-8 min-h-[160px] sm:min-h-[180px] flex items-center`}
            >
              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-10">
                <div className="absolute top-4 right-4 w-32 h-32 rounded-full bg-white/30" />
                <div className="absolute bottom-4 left-1/3 w-20 h-20 rounded-full bg-white/20" />
                <div className="absolute top-1/2 right-1/4 w-16 h-16 rounded-full bg-white/20" />
              </div>

              {/* Content */}
              <div className="relative z-10 flex items-center gap-4 sm:gap-6 w-full">
                {/* Icon */}
                <div className="hidden sm:flex items-center justify-center w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl">
                  <IconComponent className="w-8 h-8 text-white" />
                </div>

                {/* Text Content */}
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-white/80 text-xs font-medium uppercase tracking-wider">
                      {offer.validTill}
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white mb-1">
                    {offer.title}
                  </h3>
                  <p className="text-white/90 text-sm sm:text-base mb-2">
                    {offer.subtitle}
                  </p>
                  {offer.code && (
                    <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-lg px-3 py-1.5">
                      <span className="text-white text-xs">Use Code:</span>
                      <span className="text-white font-bold text-sm">{offer.code}</span>
                    </div>
                  )}
                </div>

                {/* Discount Badge */}
                <div className="hidden sm:flex flex-col items-center justify-center bg-white rounded-xl px-4 py-3 shadow-lg">
                  <span className="text-lg sm:text-xl font-extrabold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                    {offer.discount}
                  </span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={(e) => {
          e.preventDefault();
          goToPrev();
        }}
        className="absolute left-3 top-1/2 -translate-y-1/2 p-1.5 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-colors"
      >
        <ChevronLeft className="w-4 h-4 text-white" />
      </button>
      <button
        onClick={(e) => {
          e.preventDefault();
          goToNext();
        }}
        className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-colors"
      >
        <ChevronRight className="w-4 h-4 text-white" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
        {promoOffers.map((_, index) => (
          <button
            key={index}
            onClick={(e) => {
              e.preventDefault();
              setCurrentIndex(index);
            }}
            className={`w-1.5 h-1.5 rounded-full transition-all ${
              index === currentIndex
                ? 'bg-white w-4'
                : 'bg-white/50 hover:bg-white/70'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default PromoBannerCarousel;