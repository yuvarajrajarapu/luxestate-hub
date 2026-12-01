export type MainCategory = 'buy' | 'rent' | 'land' | 'commercial' | 'pg';

export type PropertyCategory = 
  | 'land-for-sale'
  | 'development-land-for-sale'
  | 'venture-for-marketing'
  | 'flat-for-sale'
  | 'house-for-sale'
  | 'airbnb-investment'
  | 'house-for-rent'
  | 'flat-for-rent'
  | 'office-for-rent-lease'
  | 'commercial-space-for-rent-lease'
  | 'pg-hostel-boys'
  | 'pg-hostel-girls'
  | 'pg-boys'
  | 'pg-girls';

export type LandType = 'plot' | 'agricultural' | 'farm-houses';

export type DevelopmentPurpose =
  | 'apartments'
  | 'villa-project'
  | 'commercial-development'
  | 'commercial-plot-subdivision'
  | 'mixed-use';

export type VentureType = 'layout' | 'non-layout';

export type AirbnbOpportunityType =
  | 'operating-airbnb'
  | 'renovation-project'
  | 'conversion-potential';

export const AIRBNB_OPPORTUNITY_OPTIONS: {
  value: AirbnbOpportunityType;
  label: string;
}[] = [
  { value: 'operating-airbnb', label: 'Operating Airbnb for Sale' },
  { value: 'renovation-project', label: 'Property for Renovation' },
  { value: 'conversion-potential', label: 'House with Airbnb Conversion Potential' },
];

export type ListingType = 'sale' | 'rent' | 'lease';

export type AreaUnit =
  | 'sqft'
  | 'sqyd'
  | 'sqm'
  | 'cents'
  | 'acres'
  | 'guntas'
  | 'ankanam'
  | 'hectares';

export type PriceUnit =
  | 'total'
  | 'per-month'
  | 'per-year'
  | 'per-day'
  | 'per-sqft'
  | 'per-sqyd'
  | 'per-sqm'
  | 'per-acre'
  | 'per-hectare'
  | 'per-cent'
  | 'per-gunta'
  | 'per-ankanam'
  | 'per-sqft-per-month'
  | 'per-sqft-per-year'
  | 'per-sqyd-per-month'
  | 'per-sqyd-per-year'
  | 'per-sqm-per-month'
  | 'per-sqm-per-year'
  | 'per-person-per-month'
  | 'per-bed-per-month'
  | 'per-room-per-month';

export type FurnishingStatus = 'fully-furnished' | 'semi-furnished' | 'unfurnished';

export type PossessionStatus = 'ready-to-move' | 'under-construction' | 'new-launch' | 'resale';

export type PostedBy = 'owner' | 'dealer' | 'builder';

export interface MediaItem {
  id: string;
  url: string;
  publicId: string;
  type: 'image' | 'video';
  order: number;
}

export interface Property {
  id: string;
  propertyCode?: string;
  title: string;
  description: string;
  category: PropertyCategory;
  categorySlug: string;
  mainCategory: MainCategory;
  landType?: LandType;
  airbnbOpportunityType?: AirbnbOpportunityType;
  listingType: ListingType;
  price: number;
  priceUnit: PriceUnit;
  pricePerSqft?: number;
  
  // Location
  location: string;
  city: string;
  state: string;
  pincode?: string;
  
  // Property Details
  area: number;
  areaUnit: AreaUnit;
  bedrooms?: number;
  bathrooms?: number;
  balconies?: number;
  floor?: number;
  totalFloors?: number;
  propertyAge?: string;
  facing?: string;
  
  // For PG/Hostel
  occupancy?: 'single' | 'double' | 'triple' | 'any';
  foodIncluded?: boolean;
  areaAcres?: number; // For PG/Hostels
  propertyAgeYears?: number; // For PG/Hostels - numeric age in years
  constructionStatus?: 'ready-to-move' | 'under-construction' | 'new-launch' | 'resale'; // For PG/Hostels
  airbnbMonthlyIncome?: number;
  airbnbOccupancyRate?: number;
  airbnbGuestRooms?: number;
  airbnbMaxGuests?: number;
  airbnbNightlyRate?: number;
  airbnbRenovationBudget?: number;
  
  // For Land
  plotSize?: number; // For Land - plot size
  landFacing?: string; // For Land - facing direction
  roadAccess?: string; // For Land - road access details
  legalClearances?: string; // For Land - legal clearance info
  developmentPurpose?: DevelopmentPurpose;
  landZoning?: string;
  roadWidthFeet?: number;
  roadFrontageFeet?: number;
  ventureType?: VentureType;
  
  // Status
  furnishingStatus?: FurnishingStatus;
  possessionStatus?: PossessionStatus;
  postedBy: PostedBy;
  
  // Dealer Info
  dealerName?: string;
  dealerPhone?: string;
  
  // Amenities
  amenities: string[];
  
  // Media
  images: MediaItem[];
  videos: MediaItem[];
  
  // Contact
  contactName: string;
  contactPhone: string;
  contactWhatsapp?: string;
  
  // Verification & Status
  isVerified: boolean;
  isFeatured: boolean;
  isSoldOut: boolean;
  showPropertyDetails?: boolean;
  
  // Timestamps
  createdAt: Date;
  updatedAt: Date;
  userId?: string;

  // Extended fields (used in structured data / SEO)
  address?: string;
  postalCode?: string;
  propertyType?: string;
  lastModified?: Date | string;
}

export const PROPERTY_CATEGORIES: { 
  value: PropertyCategory; 
  label: string; 
  listingType: ListingType;
  mainCategory: MainCategory;
  categorySlug: string;
}[] = [
  { value: 'land-for-sale', label: 'Land for Sale', listingType: 'sale', mainCategory: 'land', categorySlug: 'land-for-sale' },
  { value: 'development-land-for-sale', label: 'Development Land for Sale', listingType: 'sale', mainCategory: 'land', categorySlug: 'development-land-for-sale' },
  { value: 'venture-for-marketing', label: 'Venture for Marketing', listingType: 'sale', mainCategory: 'land', categorySlug: 'venture-for-marketing' },
  { value: 'flat-for-sale', label: 'Flat for Sale', listingType: 'sale', mainCategory: 'buy', categorySlug: 'flat-for-sale' },
  { value: 'house-for-sale', label: 'House for Sale', listingType: 'sale', mainCategory: 'buy', categorySlug: 'house-for-sale' },
  { value: 'airbnb-investment', label: 'Airbnb Investment Property', listingType: 'sale', mainCategory: 'buy', categorySlug: 'airbnb-investment' },
  { value: 'house-for-rent', label: 'House for Rent', listingType: 'rent', mainCategory: 'rent', categorySlug: 'house-for-rent' },
  { value: 'flat-for-rent', label: 'Flat for Rent', listingType: 'rent', mainCategory: 'rent', categorySlug: 'flat-for-rent' },
  { value: 'office-for-rent-lease', label: 'Office for Rent & Lease', listingType: 'lease', mainCategory: 'commercial', categorySlug: 'office-for-rent-lease' },
  { value: 'commercial-space-for-rent-lease', label: 'Commercial Space for Rent & Lease', listingType: 'lease', mainCategory: 'commercial', categorySlug: 'commercial-space-for-rent-lease' },
  { value: 'pg-hostel-boys', label: 'PG Hostel for Boys', listingType: 'rent', mainCategory: 'pg', categorySlug: 'pg-hostel-boys' },
  { value: 'pg-hostel-girls', label: 'PG Hostel for Girls', listingType: 'rent', mainCategory: 'pg', categorySlug: 'pg-hostel-girls' },
  { value: 'pg-boys', label: 'PG for Boys', listingType: 'rent', mainCategory: 'pg', categorySlug: 'pg-boys' },
  { value: 'pg-girls', label: 'PG for Girls', listingType: 'rent', mainCategory: 'pg', categorySlug: 'pg-girls' },
];

export const getCategoryAmenities = (category: PropertyCategory): string[] => {
  switch (category) {
    case 'flat-for-sale':
    case 'flat-for-rent':
      return [
        'Lift',
        'Covered Parking',
        'EV Charging',
        'Power Backup',
        'Gym',
        'Swimming Pool',
        'Park/Garden',
        'Jogging Track',
        'Security/Fire Alarm',
        'CCTV Surveillance',
        'AI-enabled Security',
        'Access Control',
        'Video Door Phone',
        'Clubhouse',
        'Children Play Area',
        'Intercom',
        'Rainwater Harvesting',
        'Waste Disposal',
        'Waste Segregation',
        'Sewage Treatment Plant',
        'Solar Power for Common Areas',
        'Co-working Space',
        'Yoga / Meditation Room',
        'Indoor Games Room',
        'Smart Home Features',
        'High-speed Fiber Internet',
        'Visitor Parking',
        'Parcel / Delivery Room',
        'Pet-friendly Area',
      ];
    case 'house-for-sale':
    case 'house-for-rent':
      return [
        'Covered Parking',
        'EV Charging Point',
        'Power Backup',
        'Park/Garden',
        'Gated Community',
        'Security/Fire Alarm',
        'CCTV Surveillance',
        'AI-enabled Security',
        'Video Door Phone',
        'Servant Room',
        'Study Room',
        'Terrace',
        'Private Garden',
        'Water Storage',
        'Rainwater Harvesting',
        'Solar Panels',
        'Smart Home Features',
        'High-speed Fiber Internet',
        'Borewell / Water Connection',
        'Water Purifier',
        'Modular Kitchen',
      ];
    case 'airbnb-investment':
      return [
        'Covered Parking',
        'Private Garden / Outdoor Space',
        'Air Conditioning',
        'Wi-Fi',
        'Equipped Kitchen',
        'Laundry',
        'Housekeeping',
        'Self Check-in',
        'Hot Water',
        'Fire Safety',
        'Smoke / CO Alarms',
        'Power Backup',
        'Water Storage',
        'Security / CCTV',
      ];
    case 'pg-hostel-boys':
    case 'pg-hostel-girls':
    case 'pg-boys':
    case 'pg-girls':
      return [
        'Food Included',
        'Wi-Fi',
        'High-speed Fiber Internet',
        'Laundry',
        'Housekeeping',
        'Power Backup',
        'TV',
        'AC',
        'Fridge',
        'Washing Machine',
        'Study Table',
        'Study / Co-working Lounge',
        'Wardrobe',
        'Personal Locker',
        'Attached Bathroom',
        'Hot Water',
        'Security',
        'CCTV Surveillance',
        'AI-enabled Security',
        'Biometric Entry',
        'On-site Warden',
        'RO / UV Drinking Water',
        'Common Kitchen',
        'Common Lounge',
        'Fire Safety',
        'App-based Maintenance Support',
        'Parking',
      ];
    case 'office-for-rent-lease':
      return [
        'Lift',
        'Covered Parking',
        'EV Charging',
        'Power Backup',
        'Central AC',
        'Fire Safety',
        'Security',
        'CCTV Surveillance',
        'AI-enabled Security',
        'Access Control',
        'Smart Building Management',
        'Cafeteria',
        'Conference Room',
        'Meeting / Collaboration Rooms',
        'Co-working Space',
        'Reception',
        'Pantry',
        'Visitor Parking',
        'High-speed Fiber Internet',
        'Server / Network Room',
        'Service Lift',
        'Energy-efficient Lighting',
        'Solar Power',
      ];
    case 'commercial-space-for-rent-lease':
      return [
        'Lift',
        'Covered Parking',
        'Visitor Parking',
        'EV Charging',
        'Power Backup',
        'Central AC',
        'Fire Safety',
        'Security',
        'CCTV Surveillance',
        'AI-enabled Security',
        'Access Control',
        'Cafeteria',
        'Conference Room',
        'Reception',
        'Pantry',
        'Customer Restrooms',
        'High-speed Fiber Internet',
        'Street-facing Frontage',
        'Signage Space',
        'Loading / Unloading Access',
        'Service / Freight Lift',
        'Generator Backup',
      ];
    case 'land-for-sale':
      return [
        'Road Access',
        'Legal Clearances',
        'Boundary Wall / Fencing',
        'Electricity Connection',
        'Water Connection',
        'Borewell / Irrigation',
        'Drainage Access',
        'Paved Road Access',
        'Highway Connectivity',
        'Fiber Internet Availability',
        'Nearby Public Transport',
        'Nearby Schools / Hospitals',
      ];
    case 'development-land-for-sale':
      return [
        'Approach Road Access',
        'Electricity Access',
        'Water Availability',
        'Borewell / Irrigation',
        'Drainage Access',
        'Stormwater Drainage',
        'Sewage Network Access',
        'Fiber Connectivity',
        'Boundary Demarcation',
        'Land Conversion / Development Approvals',
        'Clear Zoning Information',
        'Highway Connectivity',
        'Nearby Infrastructure',
        'Nearby Public Transport',
        'Soil / Geotechnical Report Available',
      ];
    case 'venture-for-marketing':
      return [
        'Internal Roads',
        'Street Lighting',
        'Gated Entry',
        'CCTV Surveillance',
        'Electricity Access',
        'Underground Power Lines',
        'Water Availability',
        'Water Supply',
        'Overhead Water Tank',
        'Drainage Access',
        'Stormwater Drainage',
        'Sewage Treatment Plant',
        'Fiber Connectivity',
        'Rainwater Harvesting',
        'Solar-powered Common Lighting',
        'Parks / Open Spaces',
        'Children Play Area',
        'Clubhouse',
        'EV Charging Provisions',
        'Avenue Plantation',
        'Boundary Wall',
      ];
    default:
      return [];
  }
};

export const shouldShowFurnishing = (category: PropertyCategory): boolean => {
  return [
    'flat-for-sale',
    'flat-for-rent',
    'house-for-sale',
    'house-for-rent',
    'airbnb-investment',
    'office-for-rent-lease',
  ].includes(category);
};

export const shouldShowBHK = (category: PropertyCategory): boolean => {
  return [
    'flat-for-sale',
    'flat-for-rent',
    'house-for-sale',
    'house-for-rent',
    'airbnb-investment',
  ].includes(category);
};

export const shouldShowOccupancy = (category: PropertyCategory): boolean => {
  return [
    'pg-hostel-boys',
    'pg-hostel-girls',
    'pg-boys',
    'pg-girls',
  ].includes(category);
};

export const getCategoryMapping = (category: PropertyCategory): {
  mainCategory: MainCategory;
  categorySlug: string;
  listingType: ListingType;
} => {
  const categoryConfig = PROPERTY_CATEGORIES.find((c) => c.value === category);
  if (!categoryConfig) {
    throw new Error(`Invalid category: ${category}`);
  }
  return {
    mainCategory: categoryConfig.mainCategory,
    categorySlug: categoryConfig.categorySlug,
    listingType: categoryConfig.listingType,
  };
};
