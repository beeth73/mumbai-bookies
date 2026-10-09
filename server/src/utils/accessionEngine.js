import ReaderPass from '../models/ReaderPass.js';

export const CITIES = ['MUM', 'BLR', 'PUN', 'DEL', 'CHE', 'KOL', 'HYD'];
export const DAYS = ['SU', 'SA'];
const VIP_NAME = /^\s*bhushan(\s+anand)?\s+ladgaonkar\s*$/i;
const RESERVED_MAX = 0x32;
const MIN = 0x33, MAX = 0xffff;

export const isVipName = (name = '') => VIP_NAME.test(name);
export const isReserved = (day, hex) => day === 'SU' && parseInt(hex, 16) <= RESERVED_MAX;

export async function generateAccessionId(name, city = 'MUM', day = 'SU') {
  if (isVipName(name)) return 'MUM-SA-5777';
  const c = CITIES.includes(city) ? city : 'MUM';
  const d = DAYS.includes(day) ? day : 'SU';
  for (let i = 0; i < 50; i++) {
    const n = Math.floor(Math.random() * (MAX - MIN + 1)) + MIN;
    const hex = n.toString(16).toUpperCase().padStart(4, '0');
    if (isReserved(d, hex)) continue;
    const id = `${c}-${d}-${hex}`;
    if (!(await ReaderPass.exists({ accessionId: id }))) return id;
  }
  throw new Error('Accession pool exhausted for this city/day');
}
