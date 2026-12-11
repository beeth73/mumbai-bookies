import ReaderPass from '../models/ReaderPass.js';

export const CITIES = ['MUM', 'BLR', 'PUN', 'DEL', 'CHE', 'KOL', 'HYD'];
export const DAYS = ['SU', 'SA'];
export const VIP_ACCESSION_ID = 'MUM-SA-5777';
const RESERVED_MAX = 0x32;
const MIN = 0x33, MAX = 0xffff;

// The VIP pass belongs to a verified email address (VIP_EMAILS, comma separated),
// never to a name anyone could type into a form.
export const isVipEmail = (email = '') => (process.env.VIP_EMAILS || '')
  .split(',')
  .map((s) => s.trim().toLowerCase())
  .filter(Boolean)
  .includes(String(email).toLowerCase());

export const isReserved = (day, hex) => day === 'SU' && parseInt(hex, 16) <= RESERVED_MAX;

export async function generateAccessionId(city = 'MUM', day = 'SU', { vip = false } = {}) {
  if (vip) return VIP_ACCESSION_ID;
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
