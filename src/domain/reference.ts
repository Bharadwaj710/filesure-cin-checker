// Evidence and unresolved aliases are documented in docs/DOMAIN_RESEARCH.md.
interface Mapping {
  label: string
  historical?: boolean
}

export const states: Readonly<Record<string, Mapping | undefined>> = {
  AN: { label: 'Andaman and Nicobar Islands' },
  AP: { label: 'Andhra Pradesh' },
  AR: { label: 'Arunachal Pradesh' },
  AS: { label: 'Assam' },
  BR: { label: 'Bihar' },
  CH: { label: 'Chandigarh' },
  CT: { label: 'Chhattisgarh' },
  DD: { label: 'Daman and Diu', historical: true },
  DL: { label: 'Delhi' },
  DN: { label: 'Dadra and Nagar Haveli', historical: true },
  GA: { label: 'Goa' },
  GJ: { label: 'Gujarat' },
  HP: { label: 'Himachal Pradesh' },
  HR: { label: 'Haryana' },
  JH: { label: 'Jharkhand' },
  JK: { label: 'Jammu and Kashmir', historical: true },
  KA: { label: 'Karnataka' },
  KL: { label: 'Kerala' },
  LD: { label: 'Lakshadweep' },
  MH: { label: 'Maharashtra' },
  ML: { label: 'Meghalaya' },
  MN: { label: 'Manipur' },
  MP: { label: 'Madhya Pradesh' },
  MZ: { label: 'Mizoram' },
  NL: { label: 'Nagaland' },
  OR: { label: 'Odisha' },
  PB: { label: 'Punjab' },
  PY: { label: 'Puducherry' },
  RJ: { label: 'Rajasthan' },
  TG: { label: 'Telangana' },
  TN: { label: 'Tamil Nadu' },
  TR: { label: 'Tripura' },
  UP: { label: 'Uttar Pradesh' },
  UR: { label: 'Uttarakhand' },
  WB: { label: 'West Bengal' },
}

export const classifications: Readonly<Record<string, Mapping | undefined>> = {
  PLC: { label: 'Indian non-government public limited company' },
  PTC: { label: 'Indian non-government private limited company' },
  GOI: { label: 'Union government company' },
  SGC: { label: 'State government company' },
  FLC: { label: 'Public limited foreign company incorporated in India' },
  FTC: { label: 'Private limited foreign company incorporated in India' },
  GAP: { label: 'Guarantee and association public company' },
  GAT: { label: 'Guarantee and association private company' },
  ULL: { label: 'Unlimited liability public company' },
  ULT: { label: 'Unlimited liability private company' },
  NPL: { label: 'Section 25 company', historical: true },
  OPC: { label: 'One Person Company' },
}
