import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Search, Building2, Home, LandPlot, Key, Briefcase, Store, Users, Trees, Fence } from 'lucide-react';
import { usePropertyCounts } from '@/hooks/usePropertyCounts';
import { useImageLazyLoad } from '@/hooks/useImageLazyLoad';
import property1 from '@/assets/properties/property-1.jpg';
import property1_320 from '@/assets/properties/property-1-320.avif';
import property1_640 from '@/assets/properties/property-1-640.avif';
import property2 from '@/assets/properties/property-2.jpg';
import property2_320 from '@/assets/properties/property-2-320.avif';
import property2_640 from '@/assets/properties/property-2-640.avif';
import property3 from '@/assets/properties/property-3.jpg';
import property3_320 from '@/assets/properties/property-3-320.avif';
import property3_640 from '@/assets/properties/property-3-640.avif';
import property4 from '@/assets/properties/property-4.jpg';
import property5 from '@/assets/properties/property-5.jpg';
import property5_320 from '@/assets/properties/property-5-320.avif';
import property5_640 from '@/assets/properties/property-5-640.avif';
import flatRent from '@/assets/properties/flat-rent.jpg';
import flatRent_320 from '@/assets/properties/flat-rent-320.avif';
import flatRent_640 from '@/assets/properties/flat-rent-640.avif';
import houseRent from '@/assets/properties/house-rent.jpg';
import houseRent_320 from '@/assets/properties/house-rent-320.avif';
import houseRent_640 from '@/assets/properties/house-rent-640.avif';
import plotSale from '@/assets/properties/plot-sale.jpg';
import plotSale_320 from '@/assets/properties/plot-sale-320.avif';
import plotSale_640 from '@/assets/properties/plot-sale-640.avif';
import agricultureLand from '@/assets/properties/agriculture-land.jpg';
import agricultureLand_320 from '@/assets/properties/agriculture-land-320.avif';
import agricultureLand_640 from '@/assets/properties/agriculture-land-640.avif';
import farmhouseSale from '@/assets/properties/farmhouse-sale.jpg';
import farmhouseSale_320 from '@/assets/properties/farmhouse-sale-320.avif';
import farmhouseSale_640 from '@/assets/properties/farmhouse-sale-640.avif';
import farmhouseRent from '@/assets/properties/farmhouse-rent.jpg';
import farmhouseRent_320 from '@/assets/properties/farmhouse-rent-320.avif';
import farmhouseRent_640 from '@/assets/properties/farmhouse-rent-640.avif';

const categories = [
  {
    id: 'flat-for-sale',
    title: 'Flats for Sale',
    subtitle: 'Apartments & Flats',
    href: '/properties?categorySlug=flat-for-sale',
    image: property1,
    imageSrcSet: `${property1_320} 320w, ${property1_640} 640w`,
    bgColor: 'bg-amber-50 dark:bg-amber-950/30',
    icon: Building2,
  },
  {
    id: 'house-for-sale',
    title: 'Houses for Sale',
    subtitle: 'Villas & Independent Houses',
    href: '/properties?categorySlug=house-for-sale',
    image: property3,
    imageSrcSet: `${property3_320} 320w, ${property3_640} 640w`,
    bgColor: 'bg-emerald-50 dark:bg-emerald-950/30',
    icon: Home,
  },
  {
    id: 'airbnb-investment',
    title: 'Airbnb Investment',
    subtitle: 'Operating, renovation & conversion opportunities',
    href: '/properties?categorySlug=airbnb-investment',
    image: property3,
    imageSrcSet: `${property3_320} 320w, ${property3_640} 640w`,
    bgColor: 'bg-orange-50 dark:bg-orange-950/30',
    icon: Home,
  },
  {
    id: 'plot',
    title: 'Plot for Sale',
    subtitle: 'Residential & Commercial Plots',
    href: '/land/plot',
    image: plotSale,
    imageSrcSet: `${plotSale_320} 320w, ${plotSale_640} 640w`,
    bgColor: 'bg-blue-50 dark:bg-blue-950/30',
    icon: Fence,
  },
  {
    id: 'development-land-for-sale',
    title: 'Land for Developers',
    subtitle: 'Residential, commercial & plot projects',
    href: '/properties?categorySlug=development-land-for-sale',
    image: property4,
    bgColor: 'bg-amber-50 dark:bg-amber-950/30',
    icon: LandPlot,
  },
  {
    id: 'venture-for-marketing',
    title: 'Venture for Marketing',
    subtitle: 'Layout & Non Layout Ventures',
    href: '/properties?categorySlug=venture-for-marketing',
    image: plotSale,
    imageSrcSet: `${plotSale_320} 320w, ${plotSale_640} 640w`,
    bgColor: 'bg-indigo-50 dark:bg-indigo-950/30',
    icon: LandPlot,
  },
  {
    id: 'agricultural',
    title: 'Agriculture Land',
    subtitle: 'Farm & Agricultural Land',
    href: '/land/agricultural',
    image: agricultureLand,
    imageSrcSet: `${agricultureLand_320} 320w, ${agricultureLand_640} 640w`,
    bgColor: 'bg-lime-50 dark:bg-lime-950/30',
    icon: Trees,
  },
  {
    id: 'farm-houses-sale',
    title: 'Farmhouse for Sale',
    subtitle: 'Luxury Farmhouses',
    href: '/land/farm-houses?type=sale',
    image: farmhouseSale,
    imageSrcSet: `${farmhouseSale_320} 320w, ${farmhouseSale_640} 640w`,
    bgColor: 'bg-teal-50 dark:bg-teal-950/30',
    icon: Home,
  },
  {
    id: 'farm-houses-rent',
    title: 'Farmhouse for Rent',
    subtitle: 'Rental Farmhouses',
    href: '/land/farm-houses?type=rent',
    image: farmhouseRent,
    imageSrcSet: `${farmhouseRent_320} 320w, ${farmhouseRent_640} 640w`,
    bgColor: 'bg-green-50 dark:bg-green-950/30',
    icon: Key,
  },
  {
    id: 'flat-for-rent',
    title: 'Flats for Rent',
    subtitle: 'Rental Apartments',
    href: '/properties?categorySlug=flat-for-rent',
    image: flatRent,
    imageSrcSet: `${flatRent_320} 320w, ${flatRent_640} 640w`,
    bgColor: 'bg-cyan-50 dark:bg-cyan-950/30',
    icon: Key,
  },
  {
    id: 'house-for-rent',
    title: 'Houses for Rent',
    subtitle: 'Rental Villas & Houses',
    href: '/properties?categorySlug=house-for-rent',
    image: houseRent,
    imageSrcSet: `${houseRent_320} 320w, ${houseRent_640} 640w`,
    bgColor: 'bg-violet-50 dark:bg-violet-950/30',
    icon: Home,
  },
  {
    id: 'office-for-rent-lease',
    title: 'Office Spaces',
    subtitle: 'For Rent & Lease',
    href: '/properties?categorySlug=office-for-rent-lease',
    image: property5,
    imageSrcSet: `${property5_320} 320w, ${property5_640} 640w`,
    bgColor: 'bg-purple-50 dark:bg-purple-950/30',
    icon: Briefcase,
  },
  {
    id: 'commercial-space-for-rent-lease',
    title: 'Commercial Spaces',
    subtitle: 'Shops & Showrooms',
    href: '/properties?categorySlug=commercial-space-for-rent-lease',
    image: property1,
    imageSrcSet: `${property1_320} 320w, ${property1_640} 640w`,
    bgColor: 'bg-rose-50 dark:bg-rose-950/30',
    icon: Store,
  },
  {
    id: 'pg-hostel-boys',
    title: 'PG for Men',
    subtitle: 'Hostels & PG',
    href: '/properties?categorySlug=pg-hostel-boys',
    image: property2,
    imageSrcSet: `${property2_320} 320w, ${property2_640} 640w`,
    bgColor: 'bg-sky-50 dark:bg-sky-950/30',
    icon: Users,
  },
  {
    id: 'pg-hostel-girls',
    title: 'PG for Women',
    subtitle: 'Hostels & PG',
    href: '/properties?categorySlug=pg-hostel-girls',
    image: property3,
    imageSrcSet: `${property3_320} 320w, ${property3_640} 640w`,
    bgColor: 'bg-pink-50 dark:bg-pink-950/30',
    icon: Users,
  },
];

const CategoryImage = ({ title, image, imageSrcSet }: {
  title: string;
  image: string;
  imageSrcSet?: string;
}) => {
  const { ref, isVisible } = useImageLazyLoad({ rootMargin: '100px 80px' });

  return (
    <picture>
      {isVisible && imageSrcSet && (
        <source
          srcSet={imageSrcSet}
          sizes="(min-width: 768px) 240px, 208px"
          type="image/avif"
        />
      )}
      <img
        ref={ref}
        src={isVisible ? image : undefined}
        alt={title}
        width={640}
        height={512}
        className="w-full h-full object-cover rounded-tl-xl group-hover:scale-105 transition-transform duration-500"
        loading="lazy"
        decoding="async"
      />
    </picture>
  );
};

const CategoryCards = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const { counts, loading } = usePropertyCounts();

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 320;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  const getCountDisplay = (categoryId: string) => {
    if (loading) return '...';
    const count = counts[categoryId] || 0;
    return count > 0 ? `${count.toLocaleString()}+` : null;
  };

  return (
    <section className="pt-10 pb-4 md:pb-6 md:pt-16">
      <div className="container mx-auto px-4">
        <div className="mb-6 flex items-end justify-between">
          <div>
            <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground">
              Explore Properties
            </h2>
            <p className="text-muted-foreground text-sm mt-1">
              Find your perfect property across all categories
            </p>
          </div>

          {/* Scroll Buttons */}
          <div className="hidden md:flex items-center gap-2">
            <button
              onClick={() => scroll('left')}
              className="p-2 rounded-full border border-border hover:bg-muted transition-colors"
              aria-label="Scroll left"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => scroll('right')}
              className="p-2 rounded-full border border-border hover:bg-muted transition-colors"
              aria-label="Scroll right"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Container */}
        <div className="relative">
          <div
            ref={scrollRef}
            className="flex gap-4 overflow-x-auto scrollbar-hide pb-4 -mx-4 px-4 snap-x snap-mandatory"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {categories.map((category) => {
              const countDisplay = getCountDisplay(category.id);
              const hasProperties = countDisplay !== null;
              const IconComponent = category.icon;

              return (
                <div
                  key={category.id}
                  className="flex-shrink-0 w-[260px] md:w-[300px] snap-start"
                >
                  <Link
                    to={category.href}
                    className={`block rounded-xl overflow-hidden ${category.bgColor} hover:shadow-xl transition-all duration-300 group relative h-[280px] md:h-[340px]`}
                  >
                    {/* Icon Badge */}
                    <div className="absolute top-4 left-4 z-20 w-10 h-10 rounded-lg bg-background/90 backdrop-blur-sm flex items-center justify-center shadow-sm">
                      <IconComponent className="w-5 h-5 text-primary" />
                    </div>

                    {/* Content with background for readability */}
                    <div className="p-5 pt-16 pb-6 relative z-10 bg-gradient-to-b from-transparent via-transparent to-background/60">
                      <h3 className="text-lg md:text-xl font-bold text-foreground mb-1">
                        {category.title}
                      </h3>
                      <p className="text-muted-foreground text-xs mb-3">
                        {category.subtitle}
                      </p>

                      {hasProperties ? (
                        <span className="inline-flex items-center gap-1.5 text-sm font-semibold bg-background/90 backdrop-blur-sm px-3 py-1.5 rounded-full shadow-sm">
                          <span className="text-foreground">{countDisplay}</span>
                          <span className="text-muted-foreground">Properties</span>
                        </span>
                      ) : (
                        <div className="inline-flex items-center gap-1.5 bg-background/90 backdrop-blur-sm px-3 py-1.5 rounded-full shadow-sm">
                          <Search className="w-3.5 h-3.5 text-primary" />
                          <span className="text-xs font-medium text-primary">
                            We are searching more for you
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Image */}
                    <div className="absolute bottom-0 right-0 w-[80%] h-[55%]">
                      <CategoryImage
                        title={category.title}
                        image={category.image}
                        imageSrcSet={category.imageSrcSet}
                      />
                    </div>

                    {/* Hover Arrow */}
                    <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-background/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
                      <svg
                        className="w-4 h-4 text-primary"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 5l7 7-7 7"
                        />
                      </svg>
                    </div>
                  </Link>
                </div>
              );
            })}
          </div>

          {/* Gradient Fades */}
          <div className="hidden md:block absolute left-0 top-0 bottom-4 w-8 bg-gradient-to-r from-background to-transparent pointer-events-none" />
          <div className="hidden md:block absolute right-0 top-0 bottom-4 w-8 bg-gradient-to-l from-background to-transparent pointer-events-none" />
        </div>

        {/* Mobile Scroll Hint */}
        <p className="text-center text-xs text-muted-foreground mt-2 md:hidden">
          ← Swipe to explore all categories →
        </p>
      </div>
    </section>
  );
};

export default CategoryCards;
