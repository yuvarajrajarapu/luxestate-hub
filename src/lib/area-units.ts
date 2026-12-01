import type { AreaUnit, LandType, PropertyCategory } from '@/types/property';

export interface AreaUnitOption {
  value: AreaUnit;
  label: string;
  displayLabel: string;
}

const AREA_UNITS: Record<AreaUnit, AreaUnitOption> = {
  sqft: { value: 'sqft', label: 'Sq. ft — చదరపు అడుగులు', displayLabel: 'sq.ft (చ.అడుగులు)' },
  sqyd: { value: 'sqyd', label: 'Sq. yd — గజాలు', displayLabel: 'sq.yd (గజాలు)' },
  sqm: { value: 'sqm', label: 'Sq. m — చదరపు మీటర్లు', displayLabel: 'sq.m (చ.మీటర్లు)' },
  cents: { value: 'cents', label: 'Cents — సెంట్లు', displayLabel: 'cents (సెంట్లు)' },
  acres: { value: 'acres', label: 'Acres — ఎకరాలు', displayLabel: 'acres (ఎకరాలు)' },
  guntas: { value: 'guntas', label: 'Guntas — గుంటలు', displayLabel: 'guntas (గుంటలు)' },
  ankanam: { value: 'ankanam', label: 'Ankanam — అంకణాలు', displayLabel: 'ankanam (అంకణాలు)' },
  hectares: { value: 'hectares', label: 'Hectares — హెక్టార్లు', displayLabel: 'hectares (హెక్టార్లు)' },
};

const AREA_UNITS_BY_CATEGORY: Record<PropertyCategory, AreaUnit[]> = {
  'land-for-sale': ['sqyd', 'sqft', 'cents', 'ankanam', 'guntas', 'sqm'],
  'development-land-for-sale': ['acres', 'guntas', 'cents', 'hectares', 'sqyd', 'sqm', 'sqft'],
  'venture-for-marketing': ['acres', 'guntas', 'cents', 'hectares', 'sqyd', 'sqm', 'sqft'],
  'flat-for-sale': ['sqft', 'sqm'],
  'house-for-sale': ['sqft', 'sqyd', 'cents', 'ankanam', 'guntas', 'sqm'],
  'airbnb-investment': ['sqft', 'sqyd', 'cents', 'ankanam', 'guntas', 'sqm'],
  'house-for-rent': ['sqft', 'sqyd', 'cents', 'ankanam', 'guntas', 'sqm'],
  'flat-for-rent': ['sqft', 'sqm'],
  'office-for-rent-lease': ['sqft', 'sqm', 'sqyd'],
  'commercial-space-for-rent-lease': ['sqft', 'sqm', 'sqyd'],
  'pg-hostel-boys': ['sqft', 'sqm'],
  'pg-hostel-girls': ['sqft', 'sqm'],
  'pg-boys': ['sqft', 'sqm'],
  'pg-girls': ['sqft', 'sqm'],
};

const DEFAULT_AREA_UNIT_BY_CATEGORY: Record<PropertyCategory, AreaUnit> = {
  'land-for-sale': 'sqyd',
  'development-land-for-sale': 'acres',
  'venture-for-marketing': 'acres',
  'flat-for-sale': 'sqft',
  'house-for-sale': 'sqft',
  'airbnb-investment': 'sqft',
  'house-for-rent': 'sqft',
  'flat-for-rent': 'sqft',
  'office-for-rent-lease': 'sqft',
  'commercial-space-for-rent-lease': 'sqft',
  'pg-hostel-boys': 'sqft',
  'pg-hostel-girls': 'sqft',
  'pg-boys': 'sqft',
  'pg-girls': 'sqft',
};

export function getAreaUnitOptions(
  category?: PropertyCategory | '',
  landType?: LandType | '',
  selectedUnit?: AreaUnit
): AreaUnitOption[] {
  let units: AreaUnit[];

  if (category === 'land-for-sale' && landType === 'agricultural') {
    units = ['acres', 'guntas', 'cents', 'hectares', 'sqyd', 'sqm', 'sqft', 'ankanam'];
  } else if (category === 'land-for-sale' && landType === 'farm-houses') {
    units = ['sqyd', 'acres', 'cents', 'guntas', 'ankanam', 'sqm', 'sqft', 'hectares'];
  } else {
    units = category ? AREA_UNITS_BY_CATEGORY[category] : AREA_UNITS_BY_CATEGORY['house-for-sale'];
  }

  const options = selectedUnit && !units.includes(selectedUnit) ? [...units, selectedUnit] : units;
  return options.map((unit) => AREA_UNITS[unit]);
}

export function getDefaultAreaUnit(
  category?: PropertyCategory | '',
  landType?: LandType | ''
): AreaUnit {
  if (category === 'land-for-sale') {
    return landType === 'agricultural' || landType === 'farm-houses' ? 'acres' : 'sqyd';
  }

  return category ? DEFAULT_AREA_UNIT_BY_CATEGORY[category] : 'sqft';
}

export function formatAreaUnit(unit?: string): string {
  if (!unit) return AREA_UNITS.sqft.displayLabel;
  if (!Object.prototype.hasOwnProperty.call(AREA_UNITS, unit)) return unit;

  return AREA_UNITS[unit as AreaUnit].displayLabel;
}
