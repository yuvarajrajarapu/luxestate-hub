import type { PriceUnit, PropertyCategory } from '@/types/property';

export interface PriceUnitOption {
  value: PriceUnit;
  label: string;
  suffix: string;
}

const PRICE_UNITS: Record<PriceUnit, PriceUnitOption> = {
  total: { value: 'total', label: 'Total Amount', suffix: '' },
  'per-month': { value: 'per-month', label: 'Per Month', suffix: '/month' },
  'per-year': { value: 'per-year', label: 'Per Year', suffix: '/year' },
  'per-day': { value: 'per-day', label: 'Per Day', suffix: '/day' },
  'per-sqft': { value: 'per-sqft', label: 'Per Sq.ft', suffix: '/sq.ft' },
  'per-sqyd': { value: 'per-sqyd', label: 'Per Sq.yd', suffix: '/sq.yd' },
  'per-sqm': { value: 'per-sqm', label: 'Per Sq.m', suffix: '/sq.m' },
  'per-acre': { value: 'per-acre', label: 'Per Acre', suffix: '/acre' },
  'per-hectare': { value: 'per-hectare', label: 'Per Hectare', suffix: '/hectare' },
  'per-cent': { value: 'per-cent', label: 'Per Cent', suffix: '/cent' },
  'per-gunta': { value: 'per-gunta', label: 'Per Gunta', suffix: '/gunta' },
  'per-ankanam': { value: 'per-ankanam', label: 'Per Ankanam', suffix: '/ankanam' },
  'per-sqft-per-month': {
    value: 'per-sqft-per-month',
    label: 'Per Sq.ft / Month',
    suffix: '/sq.ft/month',
  },
  'per-sqft-per-year': {
    value: 'per-sqft-per-year',
    label: 'Per Sq.ft / Year',
    suffix: '/sq.ft/year',
  },
  'per-sqyd-per-month': {
    value: 'per-sqyd-per-month',
    label: 'Per Sq.yd / Month',
    suffix: '/sq.yd/month',
  },
  'per-sqyd-per-year': {
    value: 'per-sqyd-per-year',
    label: 'Per Sq.yd / Year',
    suffix: '/sq.yd/year',
  },
  'per-sqm-per-month': {
    value: 'per-sqm-per-month',
    label: 'Per Sq.m / Month',
    suffix: '/sq.m/month',
  },
  'per-sqm-per-year': {
    value: 'per-sqm-per-year',
    label: 'Per Sq.m / Year',
    suffix: '/sq.m/year',
  },
  'per-person-per-month': {
    value: 'per-person-per-month',
    label: 'Per Person / Month',
    suffix: '/person/month',
  },
  'per-bed-per-month': {
    value: 'per-bed-per-month',
    label: 'Per Bed / Month',
    suffix: '/bed/month',
  },
  'per-room-per-month': {
    value: 'per-room-per-month',
    label: 'Per Room / Month',
    suffix: '/room/month',
  },
};

const SALE_UNITS: PriceUnit[] = ['total', 'per-sqft', 'per-sqm'];
const LAND_SALE_UNITS: PriceUnit[] = [
  'total',
  'per-acre',
  'per-hectare',
  'per-gunta',
  'per-cent',
  'per-ankanam',
  'per-sqyd',
  'per-sqft',
  'per-sqm',
];
const RENT_UNITS: PriceUnit[] = ['per-day', 'per-month', 'per-year'];
const LEASE_UNITS: PriceUnit[] = [
  'total',
  'per-month',
  'per-year',
  'per-sqft-per-month',
  'per-sqft-per-year',
  'per-sqyd-per-month',
  'per-sqyd-per-year',
  'per-sqm-per-month',
  'per-sqm-per-year',
];
const PG_UNITS: PriceUnit[] = [
  'per-day',
  'per-month',
  'per-year',
  'per-person-per-month',
  'per-bed-per-month',
  'per-room-per-month',
];

const PRICE_UNITS_BY_CATEGORY: Record<PropertyCategory, PriceUnit[]> = {
  'land-for-sale': LAND_SALE_UNITS,
  'development-land-for-sale': LAND_SALE_UNITS,
  'venture-for-marketing': LAND_SALE_UNITS,
  'flat-for-sale': SALE_UNITS,
  'house-for-sale': ['total', 'per-sqft', 'per-sqyd', 'per-sqm', 'per-cent', 'per-ankanam'],
  'airbnb-investment': ['total', 'per-sqft', 'per-sqyd', 'per-sqm'],
  'house-for-rent': RENT_UNITS,
  'flat-for-rent': RENT_UNITS,
  'office-for-rent-lease': LEASE_UNITS,
  'commercial-space-for-rent-lease': LEASE_UNITS,
  'pg-hostel-boys': PG_UNITS,
  'pg-hostel-girls': PG_UNITS,
  'pg-boys': PG_UNITS,
  'pg-girls': PG_UNITS,
};

const DEFAULT_PRICE_UNIT_BY_CATEGORY: Record<PropertyCategory, PriceUnit> = {
  'land-for-sale': 'total',
  'development-land-for-sale': 'total',
  'venture-for-marketing': 'total',
  'flat-for-sale': 'total',
  'house-for-sale': 'total',
  'airbnb-investment': 'total',
  'house-for-rent': 'per-month',
  'flat-for-rent': 'per-month',
  'office-for-rent-lease': 'per-month',
  'commercial-space-for-rent-lease': 'per-month',
  'pg-hostel-boys': 'per-person-per-month',
  'pg-hostel-girls': 'per-person-per-month',
  'pg-boys': 'per-person-per-month',
  'pg-girls': 'per-person-per-month',
};

export function getPriceUnitOptions(
  category?: PropertyCategory | '',
  selectedUnit?: PriceUnit
): PriceUnitOption[] {
  const units = category ? PRICE_UNITS_BY_CATEGORY[category] : SALE_UNITS;
  const options = selectedUnit && !units.includes(selectedUnit) ? [...units, selectedUnit] : units;
  return options.map((unit) => PRICE_UNITS[unit]);
}

export function getDefaultPriceUnit(category?: PropertyCategory | ''): PriceUnit {
  return category ? DEFAULT_PRICE_UNIT_BY_CATEGORY[category] : 'total';
}

export function getPriceUnitSuffix(unit?: string): string {
  if (!unit || !Object.prototype.hasOwnProperty.call(PRICE_UNITS, unit)) return '';
  return PRICE_UNITS[unit as PriceUnit].suffix;
}
