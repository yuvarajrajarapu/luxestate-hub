import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { SlidersHorizontal, Grid, List, Loader2 } from 'lucide-react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import PropertyCard from '@/components/property/PropertyCard';
import PropertyFilters from '@/components/property/PropertyFilters';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { useProperties } from '@/hooks/useProperties';
import PageSeo from '@/components/seo/PageSeo';
// import { MetadataHead } from '@/hooks/useMetadata';
// import { generateListingPageMetadata, generatePageMetadata } from '@/lib/metadata';

const CATEGORY_LABELS: Record<string, string> = {
  buy: 'Properties for Sale',
  rent: 'Properties for Rent',
  lease: 'Properties for Lease',
  sale: 'Properties for Sale',
  land: 'Land Listings',
  commercial: 'Commercial Properties',
  pg: 'PG and Hostel Listings',
  'flat-for-sale': 'Flats for Sale',
  'house-for-sale': 'Houses for Sale',
  'airbnb-investment': 'Airbnb Investment Properties',
  'flat-for-rent': 'Flats for Rent',
  'house-for-rent': 'Houses for Rent',
  'land-for-sale': 'Land for Sale',
  'development-land-for-sale': 'Development Land for Sale',
  'venture-for-marketing': 'Properties for Venture Marketing',
  'office-for-rent-lease': 'Offices for Rent or Lease',
  'commercial-space-for-rent-lease': 'Commercial Spaces for Rent or Lease',
  'pg-hostel-boys': 'Boys PG and Hostels',
  'pg-hostel-girls': 'Girls PG and Hostels',
  'pg-boys': 'Boys PG Accommodations',
  'pg-girls': 'Girls PG Accommodations',
};

const MAIN_CATEGORY_FILTERS = new Set(['buy', 'rent', 'land', 'commercial', 'pg']);

const getMainCategoryFilter = (category: string | null) => {
  switch (category) {
    case 'buy':
    case 'rent':
    case 'land':
    case 'commercial':
    case 'pg':
      return category;
    default:
      return undefined;
  }
};

const getCategoryLabel = (category: string) =>
  CATEGORY_LABELS[category] ||
  category
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');

const Properties = () => {
  const [searchParams] = useSearchParams();
  const categorySlugParam = searchParams.get('categorySlug');
  const categoryParam = searchParams.get('category');
  const typeParam = searchParams.get('type');
  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState('relevance');
  const [activeTab, setActiveTab] = useState<'all' | 'sale' | 'rent' | 'lease'>('all');

  const [filters, setFilters] = useState({
    priceRange: [0, 200000000] as [number, number],
    bhkTypes: [] as string[],
    propertyTypes: [] as string[],
    possessionStatus: [] as string[],
    postedBy: [] as string[],
    amenities: [] as string[],
    furnishing: [] as string[],
    airbnbOpportunityTypes: [] as string[],
  });

  const mainCategoryFilter = getMainCategoryFilter(categoryParam);
  const categorySlugFilter = categorySlugParam
    || (categoryParam && !MAIN_CATEGORY_FILTERS.has(categoryParam) ? categoryParam : undefined);

  // Fetch a bounded set of properties from Firestore.
  const {
    properties,
    loading,
    error,
    hasMore,
    loadingMore,
    loadMore,
  } = useProperties({
    categorySlug: categorySlugFilter,
    mainCategory: categorySlugParam ? undefined : mainCategoryFilter,
  });
  const categoryValue = categorySlugParam || categoryParam;
  const isDevelopmentLandListing = categoryValue === 'development-land-for-sale';
  const isVentureMarketingListing = categoryValue === 'venture-for-marketing';
  const isAirbnbInvestmentListing = categoryValue === 'airbnb-investment';
  const hasListingFilters = Boolean(categorySlugParam || categoryParam || typeParam);

  const handleClearFilters = () => {
    setFilters({
      priceRange: [0, 200000000],
      bhkTypes: [],
      propertyTypes: [],
      possessionStatus: [],
      postedBy: [],
      amenities: [],
      furnishing: [],
      airbnbOpportunityTypes: [],
    });
  };

  const filteredProperties = useMemo(() => {
    let result = [...properties];

    // Filter by tab
    if (activeTab !== 'all') {
      result = result.filter((p) => p.listingType === activeTab);
    }

    // Filter by URL params - categorySlug filtering (most specific)
    if (categorySlugParam) {
      result = result.filter((p) => p.categorySlug === categorySlugParam);
    }
    
    // Filter by URL params - legacy category filtering (for backward compatibility)
    if (categoryParam && !categorySlugParam) {
      result = MAIN_CATEGORY_FILTERS.has(categoryParam)
        ? result.filter((p) => p.mainCategory === categoryParam)
        : result.filter((p) => p.categorySlug === categoryParam);
    }
    
    // Filter by URL params - type filtering
    if (typeParam) {
      result = result.filter((p) => p.listingType === typeParam);
    }

    if ((categorySlugParam || categoryParam) === 'airbnb-investment' && filters.airbnbOpportunityTypes.length > 0) {
      result = result.filter((property) =>
        filters.airbnbOpportunityTypes.includes(property.airbnbOpportunityType || '')
      );
    }

    // Filter by price range
    result = result.filter(
      (p) => p.price >= filters.priceRange[0] && p.price <= filters.priceRange[1]
    );

    // Sort
    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        result.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
        break;
    }

    return result;
  }, [properties, filters, sortBy, activeTab, categoryParam, categorySlugParam, typeParam]);

  const isEmptyFilteredPage =
    hasListingFilters && !loading && !error && !hasMore && filteredProperties.length === 0;
  const listingLabel = categoryValue
    ? getCategoryLabel(categoryValue)
    : typeParam
      ? getCategoryLabel(typeParam)
      : '';
  const canonicalParams = new URLSearchParams();
  if (categorySlugParam) {
    canonicalParams.set('category', categorySlugParam);
  } else if (categoryParam) {
    canonicalParams.set('category', categoryParam);
  } else if (isEmptyFilteredPage && typeParam) {
    canonicalParams.set('type', typeParam);
  } else if (typeParam === 'sale') {
    canonicalParams.set('category', 'buy');
  } else if (typeParam === 'rent') {
    canonicalParams.set('category', 'rent');
  }
  if (typeParam && (categorySlugParam || categoryParam)) {
    canonicalParams.set('type', typeParam);
  }
  const listingPagePath = canonicalParams.size
    ? `/properties?${canonicalParams.toString()}`
    : '/properties';

  const tabs = [
    { id: 'all', label: 'All Properties' },
    { id: 'sale', label: 'For Sale' },
    { id: 'rent', label: 'For Rent' },
    { id: 'lease', label: 'For Lease' },
  ] as const;

  const pageTitle = isDevelopmentLandListing
    ? 'Development Land for Sale in India | UMY Infra'
    : isVentureMarketingListing
      ? 'Venture for Marketing in India | UMY Infra'
      : isAirbnbInvestmentListing
        ? 'Airbnb Investment Properties for Sale in India | UMY Infra'
      : listingLabel
        ? `${listingLabel} in India | UMY Infra`
        : 'Properties for Sale, Rent & Lease in India | UMY Infra';
  const pageDescription = isDevelopmentLandListing
    ? 'Explore large land parcels for apartment, villa, commercial development and commercial plot subdivision projects across India.'
    : isVentureMarketingListing
      ? 'Browse whole ventures for marketing, including layout and non-layout properties, across India.'
      : isAirbnbInvestmentListing
        ? 'Explore operating short-stay rentals, renovation projects and houses with Airbnb conversion potential for sale across India.'
      : listingLabel
        ? `Browse ${listingLabel.toLowerCase()} across India with UMY Infra. Explore current availability, pricing, locations and property details.`
        : 'Browse homes, apartments, plots and commercial properties for sale, rent or lease across India with UMY Infra.';

  return (
    <div className="min-h-screen bg-background">
      <PageSeo
        title={pageTitle}
        description={pageDescription}
        path={listingPagePath}
        noindex={isEmptyFilteredPage}
      />
      <Header />

      {/* Main Content */}
      <main className="pt-20 pb-16">
        <div className="container mx-auto px-4">
          {/* Page Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="py-8"
          >
            <h1 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
              {isDevelopmentLandListing
                ? 'Development Land for Sale'
                : isVentureMarketingListing
                  ? 'Venture for Marketing'
                  : isAirbnbInvestmentListing
                    ? 'Airbnb Investment Properties'
                  : listingLabel || 'Property Listings'}
            </h1>
            <p className="text-muted-foreground">
              {isDevelopmentLandListing
                ? 'Large land parcels for residential, commercial and commercial plot projects'
                : isVentureMarketingListing
                  ? 'Explore complete ventures offered as a layout or non-layout property'
                  : isAirbnbInvestmentListing
                    ? 'Find operating short-stay properties, renovation opportunities and homes with rental conversion potential'
                  : listingLabel
                    ? `Explore current ${listingLabel.toLowerCase()} available across India`
                    : 'Find your dream property from our curated collection'}
            </p>
          </motion.div>

          {/* Tabs */}
          <div className="flex flex-wrap gap-2 mb-6">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-lg font-medium text-sm transition-colors ${
                  activeTab === tab.id
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted text-muted-foreground hover:text-foreground'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-4">
              {/* Mobile Filter Button */}
              <Sheet open={showFilters} onOpenChange={setShowFilters}>
                <SheetTrigger asChild>
                  <Button variant="outline" className="lg:hidden">
                    <SlidersHorizontal className="w-4 h-4 mr-2" />
                    Filters
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-80 p-0">
                  <SheetHeader className="p-4 border-b">
                    <SheetTitle>Filters</SheetTitle>
                  </SheetHeader>
                  <div className="p-4 overflow-y-auto h-full">
                    <PropertyFilters
                      filters={filters}
                      onFilterChange={setFilters}
                      onClearAll={handleClearFilters}
                      categorySlug={categorySlugFilter}
                    />
                  </div>
                </SheetContent>
              </Sheet>

              <span className="text-sm text-muted-foreground">
                <strong>{filteredProperties.length}</strong> Properties shown
              </span>
            </div>

            <div className="flex items-center gap-4">
              {/* Sort */}
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="relevance">Relevance</SelectItem>
                  <SelectItem value="price-low">Price: Low to High</SelectItem>
                  <SelectItem value="price-high">Price: High to Low</SelectItem>
                  <SelectItem value="newest">Newest First</SelectItem>
                </SelectContent>
              </Select>

              {/* View Mode */}
              <div className="hidden md:flex items-center gap-1 bg-muted rounded-lg p-1">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded transition-colors ${
                    viewMode === 'grid' ? 'bg-background shadow-sm' : ''
                  }`}
                >
                  <Grid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded transition-colors ${
                    viewMode === 'list' ? 'bg-background shadow-sm' : ''
                  }`}
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Layout */}
          <div className="flex gap-8">
            {/* Desktop Sidebar Filters */}
            <aside className="hidden lg:block w-72 flex-shrink-0">
              <PropertyFilters
                filters={filters}
                onFilterChange={setFilters}
                onClearAll={handleClearFilters}
                categorySlug={categorySlugFilter}
              />
            </aside>

            {/* Property Grid */}
            <div className="flex-1">
              {loading ? (
                <div className="flex items-center justify-center py-16">
                  <Loader2 className="w-8 h-8 animate-spin text-primary" />
                </div>
              ) : error ? (
                <div className="text-center py-16">
                  <p className="text-lg text-destructive mb-4">{error}</p>
                  <Button onClick={() => window.location.reload()}>Try Again</Button>
                </div>
              ) : filteredProperties.length === 0 ? (
                <div className="text-center py-16">
                  <p className="text-lg text-muted-foreground mb-4">
                    No properties found matching your criteria
                  </p>
                  <Button onClick={handleClearFilters}>Clear Filters</Button>
                </div>
              ) : (
                <div
                  className={`grid gap-6 ${
                    viewMode === 'grid'
                      ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4'
                      : 'grid-cols-1'
                  }`}
                >
                  {filteredProperties.map((property, index) => (
                    <PropertyCard key={property.id} property={property} index={index} />
                  ))}
                </div>
              )}
              {!loading && !error && hasMore && (
                <div className="mt-8 flex justify-center">
                  <Button
                    variant="outline"
                    onClick={() => void loadMore()}
                    disabled={loadingMore}
                  >
                    {loadingMore && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    {loadingMore ? 'Loading properties...' : 'Load more properties'}
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Properties;
