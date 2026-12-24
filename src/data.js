// All project facts and photos come from the Alka Enterprises company brochure.
// Photos were scanned from the printed brochure and cleaned up; files live in public/projects/.
const pic = (name) => `/projects/${name}.webp`;

export const IMG = {
  heroVideo: '/videos/hero-desktop-v3.mp4',
  heroPoster: '/videos/hero-poster-desktop-v2.jpg',
  heroVideoMobile: '/videos/hero-mobile-v3.mp4',
  heroPosterMobile: '/videos/hero-poster-mobile-v2.jpg',
  gangaVihar: pic('ganga-vihar-1-c'),
  gangaVihar2: pic('ganga-vihar-2-c'),
  kapurMahal: pic('kapur-mahal-1-c'),
  kapurMahal2: pic('kapur-mahal-2-c'),
  itcNight: pic('itc-grand-chola-1-c'),
  itcCourtyard: pic('itc-grand-chola-2'),
  itcLobby: pic('itc-grand-chola-3'),
  infiniti: pic('infiniti-mall-1-c'),
  infiniti2: pic('infiniti-mall-2-c'),
  palmCourt: pic('palm-court-1-c'),
  palmCourt2: pic('palm-court-2-c'),
  anand: pic('anand-chs-c'),
  hasniVilla: pic('hasni-villa-1-c'),
  hasniVillaSite: pic('hasni-villa-2-c'),
  mridc: pic('mridc-1-c'),
  mridc2: pic('mridc-2-c'),
  mridc3: pic('mridc-3-c'),
  mridc4: pic('mridc-4-c'),
  mridc5: pic('mridc-5-c'),
  mridc6: pic('mridc-6-c'),
  mridc7: pic('mridc-7-c'),
  hasniVillaNow: pic('hasni-villa-now'),
  hasniVilla3: pic('hasni-villa-3-c'),
  hasniVilla4: pic('hasni-villa-4-c'),
  hasniVilla5: pic('hasni-villa-5-c'),
  hasniVilla6: pic('hasni-villa-6-c'),
  hasniVilla7: pic('hasni-villa-7-c'),
  modVashi: pic('mod-inorbit-vashi-1-c'),
  modAmanora: pic('mod-amanora-pune-1-c'),
  modKumar: pic('mod-kumar-pacific-pune-1'),
  modPhoenix: pic('mod-phoenix-bangalore-1-c'),
  modPhoenix2: pic('mod-phoenix-bangalore-2-c'),
  happyBirthday: pic('happy-birthday-thane-1-c'),
  happyBirthday2: pic('happy-birthday-thane-2-c'),
  happyBirthday3: pic('happy-birthday-thane-3-c'),
};

// Phone photos taken on site during the work. The owner confirmed (2026-12-24) that Alka did the lobby, staircase and ceiling.
const itcCeiling = pic('itc-grand-chola-6');
const itcStairs = pic('itc-grand-chola-stairs-before');
const CAPTIONS = { [itcCeiling]: 'Ornamental ceiling during the work', [itcStairs]: 'Grand staircase during the work' };

// Home page "Then & now". Each pair shows the same view and is cropped to line up.
// The photo with a `credit` is from Wikimedia Commons; its licence requires the credit line.
export const thenNow = [
  { name: 'Hasni Villa, Sikar', view: 'Front of the villa', then: pic('hasni-villa-front-then'), now: pic('hasni-villa-front-now') },
  {
    name: 'ITC Grand Chola, Chennai',
    view: 'Hotel lobby',
    then: pic('itc-grand-chola-lobby-before'),
    now: pic('itc-grand-chola-lobby-after'),
    credit: {
      by: 'Soumendra Kumar Sahoo',
      url: 'https://commons.wikimedia.org/wiki/File:ITC_Chola_Main_Hall_002.jpg',
      license: 'CC BY-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
      changes: ', cropped and brightened',
    },
  },
  { name: 'Hasni Villa, Sikar', view: 'Side of the villa', then: pic('hasni-villa-side-then'), now: pic('hasni-villa-side-now') },
  { name: 'ITC Grand Chola, Chennai', view: 'Grand staircase', then: itcStairs, now: IMG.itcLobby },
];

// What a photo shows: undefined for photos without a caption
export const captionOf = (src) => CAPTIONS[src];

export const CONTACT = {
  phones: ['+91 98924 14604', '+91 99677 37443'],
  phonesRaw: ['919892414604', '919967737443'],
  email: 'hello@alkaenterprises.co.in',
  address:
    'Room No. 401, 4th Floor, Dinath Building, 256, P B Marg, Grant Road (E), Mumbai 400004',
  mapQuery: 'Dinath+Building,+P+B+Marg,+Grant+Road+East,+Mumbai+400004',
  hours: 'Open 24 hours, 7 days a week',
  // From the owner (2026-12-17): the GST registration board and the founder's name.
  gstin: '27AMAPK4449B1ZD',
  founder: 'Arif Khatri',
};

export const NAV = [
  ['Projects', '#projects'],
  ['Services', '#services'],
  ['About', '#about'],
  ['Contact', '#contact'],
];

export const waLink = (n = CONTACT.phonesRaw[0]) =>
  `https://wa.me/${n}?text=${encodeURIComponent(
    "Hello Alka Enterprises, I'd like to discuss a project."
  )}`;

const FITOUT = 'Civil, electrical, plumbing, furniture, fire alarm';

export const projects = [
  { no: '01', name: 'Infiniti Super Mall', location: 'Andheri Link Road, Andheri (W), Mumbai', scale: '2 basements, 6 cinemas, mall', work: 'Waterproofing', status: 'Completed', type: 'Commercial', img: IMG.infiniti, client: 'K. Raheja', year: '2003–04', headline: 'Waterproofing a cinema and shopping mall for K. Raheja', imgs: [IMG.infiniti, IMG.infiniti2] },
  { no: '02', name: 'Palm Court', location: 'Malad Link Road, Malad (W), Mumbai', scale: 'G+14 · 65,000 sq.ft', work: 'Plastering, waterproofing', status: 'Completed', type: 'Residential', img: IMG.palmCourt, client: 'K. Raheja', year: '2004–05', headline: 'Plastering and waterproofing a G+14 tower for K. Raheja', imgs: [IMG.palmCourt, IMG.palmCourt2] },
  { no: '03', name: 'Anand Co-op. Housing Society', location: 'Ambedkar Road, Mahim (E), Mumbai', scale: 'G+7 · 2 wings', work: 'Renovation, restoration', status: 'Completed', type: 'Restoration', img: IMG.anand, client: 'Forward Construction', year: '2003–05' },
  { no: '04', name: 'Seawoods', location: 'Gorai Road, Borivali (W), Mumbai', scale: '7 storeys · 6 wings', work: 'Waterproofing', status: 'Completed', type: 'Residential', img: null, client: 'Gorai Shiv Shambu CHS', year: '2003' },
  { no: '05', name: 'Om Hill Crist', location: 'Ganesh Wadi, Parel Tank Road, Parel, Mumbai', scale: '16 storeys · 2 wings', work: 'Structural works', status: 'Completed', type: 'Residential', img: null },
  { no: '06', name: 'Mad Over Donuts, Oberoi Mall', location: 'Goregaon (E), Mumbai', scale: 'Restaurant', work: FITOUT, status: 'Completed', type: 'Commercial', img: null, client: 'Himesh Foods' },
  { no: '07', name: 'China House', location: 'Galleria, Hiranandani Business Park, Powai, Mumbai', scale: 'Restaurant', work: FITOUT, status: 'Completed', type: 'Hospitality', img: null },
  { no: '08', name: 'Beaumonde', location: 'Prabhadevi, Elphinstone Road, Mumbai', scale: 'Flat no. 1702', work: 'Civil, interior', status: 'Completed', type: 'Residential', img: null },
  { no: '09', name: 'Jai Bharat CHS', location: 'Near Jain Mandir, Bandra (W), Mumbai', scale: 'G+7', work: 'Restoration', status: 'Completed', type: 'Restoration', img: null },
  { no: '10', name: 'Tasmeya Tower', location: 'Opp. Millennium Hospital, Mumbra', scale: 'G+16 · 2 wings', work: 'Structural works', status: 'Completed', type: 'Residential', img: null },
  { no: '11', name: 'Sanskriti Veg Restaurant', location: 'Goregaon (W), Mumbai', scale: 'Restaurant', work: FITOUT, status: 'Completed', type: 'Hospitality', img: null },
  { no: '12', name: 'Darvesh Mahal CHS', location: 'Mohammed Ali Road, Mumbai', scale: '6 storeys · residence', work: 'Renovation, restoration', status: 'Completed', type: 'Restoration', img: null },
  { no: '13', name: 'Zakariya Manzil', location: 'I.M.M. Road, Masjid Bunder (W), Mumbai', scale: '4 storeys · residence', work: 'Renovation, restoration', status: 'Completed', type: 'Restoration', img: null },
  { no: '14', name: 'Mad Over Donuts, Inorbit Mall', location: 'Vashi, Navi Mumbai', scale: 'Restaurant', work: FITOUT, status: 'Completed', type: 'Commercial', img: IMG.modVashi, client: 'Himesh Foods', year: '2011' },
  { no: '15', name: 'Mad Over Donuts, Korum Mall', location: 'Ghodbunder Road, Thane (W)', scale: 'Restaurant', work: FITOUT, status: 'Completed', type: 'Commercial', img: null, client: 'Himesh Foods' },
  { no: '16', name: 'Mad Over Donuts, Chapel Road', location: 'Bandra (W), Mumbai', scale: 'Restaurant', work: FITOUT, status: 'Completed', type: 'Commercial', img: null, client: 'Himesh Foods' },
  { no: '17', name: 'Mad Over Donuts, Amanora Town Centre', location: 'Magarpatta, Pune', scale: 'Restaurant', work: FITOUT, status: 'Completed', type: 'Commercial', img: IMG.modAmanora, client: 'Himesh Foods', year: '2011' },
  { no: '18', name: 'Mad Over Donuts, Kumar Pacific Mall', location: 'Swargate, Pune', scale: 'Restaurant', work: FITOUT, status: 'Completed', type: 'Commercial', img: IMG.modKumar, client: 'Himesh Foods', year: '2011' },
  { no: '19', name: 'Mad Over Donuts, Phoenix Marketcity', location: 'Whitefield, Bengaluru', scale: 'Restaurant', work: FITOUT, status: 'Completed', type: 'Commercial', img: IMG.modPhoenix, client: 'Himesh Foods', year: '2011', imgs: [IMG.modPhoenix, IMG.modPhoenix2] },
  { no: '20', name: 'Kamla Mills, commercial building', location: 'Lower Parel, Mumbai', scale: 'Commercial · 6 slabs', work: 'RCC work', status: 'Completed', type: 'Commercial', img: null, client: 'Kamla Group' },
  { no: '21', name: 'Kamla Mills, basement', location: 'Lower Parel, Mumbai', scale: 'Basement · commercial', work: 'Waterproofing', status: 'Completed', type: 'Commercial', img: null, client: 'Kamla Group' },
  { no: '22', name: 'Malik Residency', location: 'Mumbra', scale: '2 towers · 15 storeys each', work: 'Plastering, painting', status: 'Completed', type: 'Residential', img: null, client: 'United Construction' },
  { no: '23', name: 'Shanti & Santosh', location: 'Andheri, Mumbai', scale: '7-storey SRA + 14-storey sale building', work: 'Structural work', status: 'Completed', type: 'Residential', img: null, client: 'Shanti & Santosh Developers' },
  { no: '24', name: 'Royal Heritage', location: 'Gorai, Mumbai', scale: '14 storeys', work: 'Structural work', status: 'Completed', type: 'Residential', img: null, client: 'Kunal Builders' },
  { no: '25', name: 'Trupti CHS', location: 'Goregaon, Mumbai', scale: '13 storeys', work: 'Civil work', status: 'Completed', type: 'Residential', img: null, client: 'Alka Enterprises' },
  { no: '26', name: 'ITC Hotel Grand Chola', location: '63 Mount Road, Guindy, Chennai', scale: 'Luxury hotel · 2,50,000 sq.ft', work: FITOUT, status: 'Completed', type: 'Hospitality', img: IMG.itcNight, client: 'ITC Hotels', year: '2013', headline: 'Turnkey civil, MEP and furniture work for a 2,50,000 sq.ft luxury hotel', imgs: [IMG.itcNight, IMG.itcCourtyard, IMG.itcLobby, itcStairs, itcCeiling], note: 'Our work here includes the lobby, the grand staircase and the ceilings.' },
  { no: '27', name: 'Happy Birthday cake shop', location: 'Ghodbunder Road, Thane (W)', scale: 'Restaurant', work: FITOUT, status: 'Completed', type: 'Commercial', img: IMG.happyBirthday, client: 'The Fabulous Cake Company', year: '2013', imgs: [IMG.happyBirthday, IMG.happyBirthday2, IMG.happyBirthday3] },
  { no: '28', name: 'Natalwala Building', location: 'Cadell Road, Mahim (W), Mumbai', scale: '3 storeys · A & B wings', work: 'Waterproofing, restoration', status: 'Completed', type: 'Restoration', img: null },

  { no: '29', name: 'Ganga Vihar', location: 'Marine Drive, Mumbai', scale: '5 storeys · A & B wings', work: 'Waterproofing, restoration', status: 'Completed', type: 'Restoration', img: IMG.gangaVihar, client: 'Dana Bhai Jewelers', headline: 'Restoring an A & B wing residence on Marine Drive', imgs: [IMG.gangaVihar, IMG.gangaVihar2] },
  { no: '30', name: 'Gustad Chamber', location: 'L.N. Jadhav Marg, Mumbai', scale: '4 storeys · A & B wings', work: 'Waterproofing, restoration', status: 'Completed', type: 'Restoration', img: null },
  { no: '31', name: 'Sheryar Baugh, C wing', location: 'Babulla Tank Road, Mumbai', scale: '6 storeys · residence', work: 'Waterproofing, restoration', status: 'Completed', type: 'Restoration', img: null },
  { no: '32', name: 'Eby Castle', location: 'Mohammed Ali Road, Mumbai', scale: '7 storeys · residence', work: 'Waterproofing, restoration', status: 'Completed', type: 'Restoration', img: null },
  { no: '33', name: 'Kapur Mahal', location: 'Netaji Subhash Road, Marine Drive, Mumbai', scale: 'G+5 · residence', work: 'Waterproofing, restoration', status: 'Completed', type: 'Restoration', img: IMG.kapurMahal, year: '2019', headline: 'Waterproofing and restoration of a Marine Drive residence', imgs: [IMG.kapurMahal, IMG.kapurMahal2] },
  { no: '34', name: 'MRIDC Corporate Office', location: 'Hoechst House, Nariman Point, Mumbai', scale: 'Corporate office', work: FITOUT, status: 'Completed', type: 'Commercial', img: IMG.mridc, client: 'MRIDC', year: '2019', headline: 'A turnkey fit-out of the MRIDC corporate office at Nariman Point', imgs: [IMG.mridc, IMG.mridc2, IMG.mridc3, IMG.mridc4, IMG.mridc5, IMG.mridc6, IMG.mridc7] },
  { no: '35', name: 'Hasni Villa', location: 'National Highway 11, Sikar, Rajasthan', scale: 'Private villa', work: 'Civil, structural, waterproofing, electrical, plumbing, furniture', status: 'Completed', type: 'Residential', img: IMG.hasniVillaNow, year: 'Started 2019', client: 'Mr. Mohammed Yusuf Imamuddin', headline: 'A private villa, built by Alka from foundation to finish', short: 'Built from foundation to finish', imgs: [IMG.hasniVillaNow, IMG.hasniVilla3, IMG.hasniVilla4, IMG.hasniVilla5, IMG.hasniVilla6, IMG.hasniVilla7, IMG.hasniVilla, IMG.hasniVillaSite] },
];

export const projectByNo = (no) => projects.find((p) => p.no === no);

// Projects with photos get their own page at /work/<slug>/ (see scripts/pages.mjs).
export const slugOf = (p) =>
  p.name.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const projectPages = projects.filter((p) => p.img);
export const workUrl = (p) => (p?.img ? `/work/${slugOf(p)}/` : null);

// Opening lines of /work/ and /about/, shared with the crawler snapshot in vite.seo.js.
export const pageIntro = {
  work: `${projects.length} projects from our company brochure: housing societies, heritage buildings, towers, malls, restaurants and a luxury hotel, in Mumbai, Thane, Pune, Bengaluru, Chennai and Rajasthan.`,
  about: `${CONTACT.founder} started Alka Enterprises in March 1992. We work from the fourth floor of Dinath Building on P B Marg, Grant Road (E), and our brochure lists ${projects.length} projects, from Marine Drive housing societies to a luxury hotel in Chennai.`,
};

// Brochure scales use " · " as a separator; pages read better with commas.
export const plain = (s = '') => s.replace(/ · /g, ', ');

// One factual sentence built only from the project's data fields.
export const projectSentence = (p) =>
  `Alka Enterprises ${p.status === 'In Progress' ? 'is doing' : 'did'} the ${p.work.toLowerCase().replace(/, ([^,]+)$/, ' and $1')} work at ${p.name}, ${p.location}${
    p.client ? `, for ${p.client}` : ''
  }${p.year ? ` (${p.year.replace(/^Started/, 'started')})` : ''}.`;

// Marine Drive and Andheri first: premium Mumbai addresses with real photos.
export const featured = ['33', '29', '26', '01', '02', '35'].map(
  (n) => projects.find((p) => p.no === n)
);

export const services = [
  {
    k: '01',
    title: 'Structural Works (RCC)',
    body: 'Structural repair, slab and column strengthening, reinforced concrete framing and podium decks.',
    refs: ['Kamla Mills, Lower Parel', 'Tasmeya Tower, Mumbra'],
    img: IMG.hasniVillaSite,
  },
  {
    k: '02',
    title: 'Waterproofing & Restoration',
    body: 'Waterproofing for terraces, podiums, basements and façades, plus structural repair of ageing RCC. Most of our housing society and heritage work is this kind.',
    refs: ['Kapur Mahal, Marine Drive', 'Ganga Vihar, Marine Drive', 'Infiniti Super Mall'],
    img: IMG.kapurMahal2,
  },
  {
    k: '03',
    title: 'Turnkey Fit-Outs',
    body: 'Civil, electrical, plumbing, furniture and fire alarm work under one contract and one schedule, run by one team.',
    refs: ['Mad Over Donuts, 7 outlets', 'MRIDC office, Nariman Point'],
    img: IMG.modPhoenix2,
  },
  {
    k: '04',
    title: 'Plastering & Painting',
    body: 'Internal and external plaster, texture and protective coatings on high-rise buildings.',
    refs: ['Palm Court, Malad', 'Malik Residency, Mumbra'],
    img: IMG.palmCourt2,
  },
  {
    k: '05',
    title: 'Renovation & Restoration',
    body: 'Building repair and renovation of heritage and residential buildings while people still live in them. We phase the work, control dust and plan around residents.',
    refs: ['Anand CHS, Mahim', 'Natalwala Building, Mahim'],
    img: IMG.gangaVihar2,
  },
  {
    k: '06',
    title: 'Interior & Exterior Finishing',
    body: 'Joinery, stone, cladding, false ceilings and façade finishing to hotel-grade tolerances, as at ITC Grand Chola.',
    refs: ['ITC Grand Chola, Chennai', 'Beaumonde, Prabhadevi'],
    img: IMG.itcLobby,
  },
];

// Real client quotes only, with the client's permission. The section stays hidden while this is empty.
// { quote: '…', name: 'Full name', role: 'Chairman', org: 'Society or company', project: 'Project name' },
export const testimonials = [];

export const clients = [
  'ITC Hotels',
  'K. Raheja',
  'Kamla Group',
  'MRIDC',
  'Himesh Foods (Mad Over Donuts)',
  'Kunal Builders',
  'United Construction',
  'Shanti & Santosh Developers',
  'The Fabulous Cake Company',
];

export const cities = [
  // `known` names the signature job in each place (from the brochure project list).
  { name: 'Mumbai', known: 'Marine Drive, Nariman Point, Lower Parel, Andheri', x: 26, y: 62 },
  { name: 'Thane & Navi Mumbai', known: 'Tasmeya Tower, Korum Mall, Inorbit Mall', x: 30, y: 57 },
  { name: 'Pune', known: 'Amanora Town Centre, Kumar Pacific Mall', x: 36, y: 66 },
  { name: 'Bangalore', known: 'Phoenix Marketcity, Whitefield', x: 44, y: 82 },
  { name: 'Chennai', known: 'ITC Grand Chola, a 2,50,000 sq.ft luxury hotel', x: 55, y: 83 },
  { name: 'Rajasthan', known: 'Hasni Villa, Sikar, built from the ground up', x: 27, y: 36 },
];

// One card per project: the same client twice reads as padding.
export const galleryShots = [
  { no: '33', img: IMG.kapurMahal, title: 'Kapur Mahal', meta: 'Marine Drive · waterproofing & restoration' },
  { no: '29', img: IMG.gangaVihar, title: 'Ganga Vihar', meta: 'Marine Drive · waterproofing & restoration' },
  { no: '26', img: IMG.itcNight, title: 'ITC Grand Chola', meta: 'Chennai · 2,50,000 sq.ft' },
  { no: '01', img: IMG.infiniti2, title: 'Infiniti Super Mall', meta: 'Andheri (W) · waterproofing' },
  { no: '34', img: IMG.mridc, title: 'MRIDC Corporate Office', meta: 'Nariman Point · turnkey fit-out' },
  { no: '02', img: IMG.palmCourt, title: 'Palm Court', meta: 'Malad (W) · G+14, plastering & waterproofing' },
  { no: '35', img: IMG.hasniVillaNow, title: 'Hasni Villa', meta: 'Sikar, Rajasthan · completed, built by Alka', pos: '50% 15%' },
  { no: '19', img: IMG.modPhoenix2, title: 'Mad Over Donuts', meta: 'Phoenix Marketcity, Bengaluru · turnkey' },
  { no: '27', img: IMG.happyBirthday, title: 'Happy Birthday cake shop', meta: 'Thane (W) · turnkey fit-out' },
  { no: '03', img: IMG.anand, title: 'Anand CHS', meta: 'Mahim (E) · renovation & restoration' },
];

// Questions people ask before hiring a contractor. Shown on the page and sent to Google as FAQPage schema
// (vite.seo.js), so answers must stay factual and match what the rest of the site says.
export const faq = [
  { q: 'What does Alka Enterprises do?',
    a: 'Alka Enterprises is a building repair, civil and structural contractor based at Grant Road, Mumbai. We do building repair and restoration, waterproofing, RCC and structural works, plastering and painting, interior and exterior finishing, and turnkey fit-outs.' },
  { q: 'How long has Alka Enterprises been working?',
    a: 'Since March 1992, when Arif Khatri founded the firm. Past clients include K. Raheja, ITC Hotels, Kamla Group, MRIDC and Himesh Foods (Mad Over Donuts).' },
  { q: 'Which areas do you work in?',
    a: 'Mostly Mumbai, Thane and Navi Mumbai. We have also completed projects in Pune, Bengaluru, Chennai and Sikar in Rajasthan.' },
  { q: 'Do you waterproof and restore housing society buildings?',
    a: 'Yes. Most of our restoration work is for housing societies and older buildings, such as Kapur Mahal and Ganga Vihar on Marine Drive, Anand CHS in Mahim and Jai Bharat CHS in Bandra.' },
  { q: 'Can the work be done while residents live in the building?',
    a: 'Yes. We phase the work, control dust and plan around residents, as we have done on occupied buildings in Mahim, Marine Drive and Masjid Bunder.' },
  { q: 'How much does the work cost?',
    a: "We don't publish fixed prices. The site visit is free, and we send a quotation within one week. Payment is taken in stages." },
  { q: 'How do I contact Alka Enterprises?',
    a: 'Call or WhatsApp +91 98924 14604 or +91 99677 37443, or visit Room No. 401, 4th Floor, Dinath Building, 256, P B Marg, Grant Road (E), Mumbai 400004. Open 24 hours, 7 days a week.' },
  { q: 'Do you build new RCC frames or only repair old ones?',
    a: 'Both. New frames include Tasmeya Tower in Mumbra (G+16, two wings) and Om Hill Crist in Parel (16 storeys, two wings), and we worked on six slabs at Kamla Mills in Lower Parel for Kamla Group. Our structural services also cover slab and column strengthening.' },
  { q: 'Can one contractor handle civil, electrical, plumbing, furniture and fire alarm work?',
    a: 'Yes. Our turnkey fit-outs put all of it under one contract, as at ITC Hotel Grand Chola in Chennai (2,50,000 sq.ft for ITC Hotels, completed 2013) and seven Mad Over Donuts outlets for Himesh Foods.' },
  { q: 'Is the site visit free?',
    a: 'Yes. Alka Enterprises visits the building at no charge, then sends a quotation. Call or WhatsApp +91 98924 14604 to book a visit.' },
  { q: 'What guarantee do you give on waterproofing?',
    a: 'Alka Enterprises gives a 10-year guarantee on its waterproofing work.' },
  { q: 'How soon do you send a quotation, and how is payment taken?',
    a: 'We send the quotation within one week of the site visit. Payment is taken in stages, not all at once.' },
  { q: 'Do you repair old buildings in Mumbai?',
    a: 'Yes. Alka Enterprises repairs old and occupied buildings: slab and column strengthening, waterproofing, plastering, painting and full restoration. Past repair and restoration work includes Anand CHS in Mahim, Jai Bharat CHS in Bandra, Darvesh Mahal CHS on Mohammed Ali Road and Zakariya Manzil in Masjid Bunder.' },
];

// Last time the site's text changed. Goes into sitemap lastmod and schema dateModified: update it only with real content edits.
export const CONTENT_UPDATED = '2026-12-24';

// One crawlable page per core service (built from services + projects above; see src/ServicePage.jsx).
export const servicePages = [
  { slug: 'waterproofing', service: 'Waterproofing & Restoration', match: /waterproof/i,
    h1: 'Waterproofing contractor in Mumbai',
    intro: 'Our waterproofing work runs from cinema and mall basements in Andheri to G+14 towers in Malad and old Marine Drive residences.',
    summary: 'Past waterproofing jobs include the two basements and six cinemas of Infiniti Super Mall in Andheri (W) for K. Raheja (2003–04), the G+14, 65,000 sq.ft Palm Court tower in Malad (W) for K. Raheja (2004–05), Seawoods in Borivali (W), seven storeys and six wings, for Gorai Shiv Shambu CHS (2003), and the Kamla Mills basement in Lower Parel for Kamla Group.',
    faq: [10, 9, 11, 3, 4, 2, 6] },
  { slug: 'structural-repair', service: 'Structural Works (RCC)', match: /structural|rcc|civil work/i,
    h1: 'Structural repair and RCC contractor in Mumbai',
    intro: 'We repair, strengthen and build RCC frames for commercial and residential buildings, from Kamla Mills in Lower Parel to towers in Mumbra.',
    summary: 'Our structural work includes Tasmeya Tower in Mumbra (G+16, two wings), Om Hill Crist in Parel (16 storeys, two wings), Royal Heritage in Gorai (14 storeys, for Kunal Builders), a 7-storey SRA building and a 14-storey sale building in Andheri for Shanti & Santosh Developers, and RCC work on six slabs of a commercial building at Kamla Mills, Lower Parel, for Kamla Group.',
    faq: [12, 9, 11, 7, 5, 2, 6] },
  { slug: 'building-restoration', service: 'Renovation & Restoration', match: /restoration|renovation/i,
    h1: 'Building repair and restoration contractor in Mumbai',
    intro: 'We repair and restore old and occupied buildings: cracked plaster, leaks, slabs, columns and painting. Most of this work is for occupied housing societies and heritage buildings in South Mumbai (Marine Drive, Mohammed Ali Road, Masjid Bunder), Mahim and Bandra.',
    summary: 'Anand Co-op. Housing Society in Mahim (E), G+7 with two wings, was renovated and restored in 2003–05 for Forward Construction. Other completed restorations include Jai Bharat CHS in Bandra (W), Darvesh Mahal CHS on Mohammed Ali Road, Zakariya Manzil in Masjid Bunder (W) and Natalwala Building in Mahim (W).',
    faq: [12, 9, 11, 10, 3, 4, 2, 6] },
  { slug: 'turnkey-fit-outs', service: 'Turnkey Fit-Outs', match: /furniture/i,
    h1: 'Turnkey fit-out contractor in Mumbai',
    intro: 'Civil, electrical, plumbing, furniture and fire alarm work under one contract: seven Mad Over Donuts outlets, the MRIDC office at Nariman Point and the ITC Grand Chola hotel.',
    summary: 'Our largest fit-out is ITC Hotel Grand Chola in Guindy, Chennai: civil, electrical, plumbing, furniture and fire alarm work across 2,50,000 sq.ft for ITC Hotels, completed in 2013. For Himesh Foods we fitted out seven Mad Over Donuts outlets in Mumbai, Thane, Navi Mumbai, Pune and Bengaluru, four of them in 2011.',
    faq: [9, 11, 8, 5, 2, 6] },
  { slug: 'plastering-painting', service: 'Plastering & Painting', match: /plaster|paint/i,
    h1: 'Plastering and painting contractor in Mumbai',
    intro: 'Internal and external plaster on residential towers: plastering at a G+14 tower in Malad, and plastering and painting at two 15-storey towers in Mumbra.',
    summary: 'Palm Court in Malad (W), G+14 and 65,000 sq.ft, was plastered and waterproofed for K. Raheja in 2004–05. At Malik Residency in Mumbra, two towers of 15 storeys each, we did the plastering and painting for United Construction.',
    faq: [9, 11, 5, 2, 6] },
];

// /guides/: short, general advice for building owners and housing societies. Plain practice only:
// no prices, no timelines, no promises, no claims about results. Shared with the crawler snapshot.
export const guidesIntro = 'Short notes for housing societies and building owners in Mumbai, written before you call any contractor, including us.';
export const guides = [
  {
    slug: 'waterproofing',
    title: 'Waterproofing: fix it before the monsoon',
    points: [
      'Plan waterproofing in the dry months. Terrace and wall work done in the rain does not bond well, and Mumbai gets heavy rain from June to September.',
      'Water usually gets in at the terrace, cracks in the outer plaster, joints around windows, and gaps around pipes that pass through walls.',
      'Clear terrace drains and outlets before the rains. Standing water on a terrace finds every crack.',
      'Painting over a damp wall hides the patch for a season. The water stays inside and the paint peels again.',
      'Ask for a site visit first. The right treatment depends on where the water comes from, not on the patch you see.',
    ],
  },
  {
    slug: 'leaks',
    title: 'Leaks and damp walls: find the source first',
    points: [
      'A damp patch is often far from the real leak. Water travels along slabs, pipes and plaster before it shows.',
      'Damp under a bathroom or kitchen points to plumbing lines or tile joints above. Damp on an outer wall after rain points to the outside face of the building.',
      'Watch when it gets worse. Worse after rain means outside water. Worse after use of a bathroom means plumbing.',
      'Rust stains, cracks along a beam or column, or concrete that flakes off need a structural engineer, not only a leak repair.',
      'Fix the cause, then repair the plaster, then paint. In that order.',
    ],
  },
  {
    slug: 'restoration',
    title: 'Restoring an old society building',
    points: [
      'Start with a structural audit by a qualified structural engineer. Older buildings in Mumbai need periodic structural audits under BMC rules, and the audit tells you what the repair must cover.',
      'Agree the full scope with the society committee before work starts: structural repair, plaster, waterproofing, drainage and painting.',
      'The usual order is structural repair first, then plaster and waterproofing, then painting. Painting first wastes money.',
      'Residents can usually stay in the building. Ask the contractor how they will phase the work, control dust and keep stairs and entrances safe.',
      'Keep one person from the committee as the contact for the contractor, so decisions are quick and on record.',
    ],
  },
  {
    slug: 'hiring',
    title: 'What to check before you hire a contractor',
    points: [
      'Ask for past work you can see: addresses, photos, and if possible a society or client you can speak to.',
      'Check the firm is registered for GST and has a fixed office you can visit.',
      'Get a written scope and estimate after a site visit. A price given on the phone, before anyone sees the building, is a guess.',
      'Ask who will supervise the site every day, and whether the workers are the firm\'s own or brought in for the job.',
      'Agree payments by stage of work, written down, instead of a large advance.',
    ],
  },
  {
    slug: 'repair-board',
    title: 'Repair Board and cessed buildings: who repairs what',
    points: [
      'A cessed building is an old building in Mumbai\'s island city that pays a repair cess. The Mumbai Building Repairs and Reconstruction Board, a unit of MHADA, looks after structural repairs to these buildings.',
      'People usually call it the Repair Board. It gives its repair work to contractors through public tenders.',
      'If your building is cessed, tenants and landlords can report dangerous cracks, sagging slabs or loose plaster to the Board\'s ward office.',
      'A housing society that owns its building arranges and pays for its own repairs, and picks its own contractor.',
      'Not sure which one you are? Look for repair cess on the property tax bill, or ask the Board\'s ward office.',
    ],
  },
];

// /housing-societies/: how a society works with us. Confirmed by the owner: free site visit, quotation within a week,
// payment in stages, 10-year waterproofing guarantee (2026-12-23). Do not add job durations or other promises without asking.
export const societiesIntro = 'Most of our restoration work is for occupied housing societies and old residential buildings in Mumbai, from Marine Drive and Mohammed Ali Road to Mahim, Bandra and Borivali.';
export const societySteps = [
  ['Call or WhatsApp us', 'Tell us the building, the floors and the problem: leaks, cracks, falling plaster, a structural audit report, or a full repair and painting job.'],
  ['Free site visit', 'We visit the building at no charge, see the terrace, walls and problem flats with the committee, and read any structural audit report you already have.'],
  ['Quotation', 'Within one week we send our quotation to the society, based on what we saw on site and the repairs your engineer or audit has asked for.'],
  ['Committee decision', 'The committee compares quotations and approves the work in the way the society’s own rules require.'],
  ['Work on site', 'We carry out the agreed repair, waterproofing, plastering and painting. Payment is taken in stages.'],
  ['10-year waterproofing guarantee', 'Our waterproofing work carries a 10-year guarantee.'],
];
export const societyChecklist = [
  'Get a structural audit from a qualified structural engineer first, so every contractor quotes for the same repairs.',
  'Compare at least three quotations for the same scope of work.',
  'Put the scope, the materials and the payment stages in writing before work starts.',
  'Ask each contractor for a guarantee in writing on waterproofing and repairs, and for how long.',
  'Plan external repair and painting outside the monsoon months.',
];
export const societyFaq = [9, 11, 10, 4, 3, 2];
export const societyProjectNos = ['03', '09', '12', '13', '04', '33', '25'];

// /south-mumbai/: our listed projects in the island city, grouped by area. One page on purpose:
// near-identical pages per area with no work behind them are doorway pages, which Google demotes.
export const southMumbaiIntro = 'Alka Enterprises repairs, restores and waterproofs old and occupied buildings in South Mumbai. Our office is at Dinath Building on P B Marg, Grant Road (E), and we have worked from Mumbai since 1992.';
export const southMumbaiAreas = [
  ['Marine Drive', ['33', '29']],
  ['Mohammed Ali Road and Masjid Bunder', ['12', '32', '13']],
  ['Babulla Tank Road', ['31']],
  ['Nariman Point', ['34']],
  ['Further north: Lower Parel, Parel, Prabhadevi and Mahim', ['20', '21', '05', '08', '03', '28']],
];
export const southMumbaiFaq = [12, 9, 11, 10, 4];
export const southMumbaiNote = 'We also take work in Grant Road, Girgaon and nearby areas. Call us with the address and we will tell you if we can visit.';
