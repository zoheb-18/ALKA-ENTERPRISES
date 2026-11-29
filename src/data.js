// All project facts and photos come from the Alka Enterprises company brochure.
// Photos were scanned from the printed brochure and cleaned up; files live in public/projects/.
const pic = (name) => `/projects/${name}.webp`;

export const IMG = {
  heroVideo: '/videos/alka-mumbai-hero-31sec.mp4',
  heroPoster: '/videos/hero-poster.jpg',
  gangaVihar: pic('ganga-vihar-1'),
  gangaVihar2: pic('ganga-vihar-2'),
  kapurMahal: pic('kapur-mahal-1'),
  kapurMahal2: pic('kapur-mahal-2'),
  itcNight: pic('itc-grand-chola-1'),
  itcCourtyard: pic('itc-grand-chola-2'),
  itcLobby: pic('itc-grand-chola-3'),
  infiniti: pic('infiniti-mall-1'),
  infiniti2: pic('infiniti-mall-2'),
  palmCourt: pic('palm-court-1'),
  palmCourt2: pic('palm-court-2'),
  anand: pic('anand-chs'),
  seawoods: pic('seawoods-1'),
  hasniVilla: pic('hasni-villa-1'),
  hasniVillaSite: pic('hasni-villa-2'),
  hasniVillaNow: pic('hasni-villa-now'),
  modVashi: pic('mod-inorbit-vashi-1'),
  modAmanora: pic('mod-amanora-pune-1'),
  modKumar: pic('mod-kumar-pacific-pune-1'),
  modPhoenix: pic('mod-phoenix-bangalore-1'),
  modPhoenix2: pic('mod-phoenix-bangalore-2'),
  happyBirthday: pic('happy-birthday-thane-1'),
};

export const CONTACT = {
  phones: ['+91 98924 14604', '+91 99677 37443'],
  phonesRaw: ['919892414604', '919967737443'],
  email: 'alkaenterprisesint@yahoo.com',
  address:
    '256, Dinath Bldg, 4th Floor, Room No. 401, P B Marg, Grant Road (E), Mumbai 400004',
  mapQuery: 'Dinath+Building,+P+B+Marg,+Grant+Road+East,+Mumbai+400004',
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

const FITOUT = 'Civil, electrical, plumbing, furniture, FAS';

export const projects = [
  { no: '01', name: 'Infiniti Super Mall', location: 'Andheri Link Road, Andheri (W), Mumbai', scale: '2 basements, 6 cinemas, mall', value: '₹88 L', work: 'Waterproofing', status: 'Completed', type: 'Commercial', img: IMG.infiniti, client: 'K. Raheja', year: '2003–04', headline: 'Waterproofing a cinema and shopping mall for K. Raheja', imgs: [IMG.infiniti, IMG.infiniti2] },
  { no: '02', name: 'Palm Court', location: 'Malad Link Road, Malad (W), Mumbai', scale: 'G+14 · 65,000 sq.ft', value: '₹1.05 Cr', work: 'Plastering, waterproofing', status: 'Completed', type: 'Residential', img: IMG.palmCourt, client: 'K. Raheja', year: '2004–05', headline: 'Plastering and waterproofing a G+14 tower for K. Raheja', imgs: [IMG.palmCourt, IMG.palmCourt2] },
  { no: '03', name: 'Anand Co-op. Housing Society', location: 'Ambedkar Road, Mahim (E), Mumbai', scale: 'G+7 · 2 wings', value: '₹65 L', work: 'Renovation, restoration', status: 'Completed', type: 'Restoration', img: IMG.anand, client: 'Forward Construction', year: '2003–05' },
  { no: '04', name: 'Seawoods', location: 'Gorai Road, Borivali (W), Mumbai', scale: '7 storeys · 6 wings', value: '₹46 L', work: 'Waterproofing', status: 'Completed', type: 'Residential', img: IMG.seawoods, client: 'Gorai Shiv Shambu CHS', year: '2003' },
  { no: '05', name: 'Om Hill Crist', location: 'Ganesh Wadi, Parel Tank Road, Parel, Mumbai', scale: '16 storeys · 2 wings', value: '₹72 L', work: 'Structural works', status: 'Completed', type: 'Residential', img: null },
  { no: '06', name: 'Mad Over Donuts, Oberoi Mall', location: 'Goregaon (E), Mumbai', scale: 'Restaurant', value: '₹56 L', work: FITOUT, status: 'Completed', type: 'Commercial', img: null, client: 'Himesh Foods' },
  { no: '07', name: 'China House', location: 'Galleria, Hiranandani Business Park, Powai, Mumbai', scale: 'Restaurant', value: '₹39 L', work: FITOUT, status: 'Completed', type: 'Hospitality', img: null },
  { no: '08', name: 'Beaumonde', location: 'Prabhadevi, Elphinstone Road, Mumbai', scale: 'Flat no. 1702', value: '₹25 L', work: 'Civil, interior', status: 'Completed', type: 'Residential', img: null },
  { no: '09', name: 'Jai Bharat CHS', location: 'Near Jain Mandir, Bandra (W), Mumbai', scale: 'G+7', value: '₹35 L', work: 'Restoration', status: 'Completed', type: 'Restoration', img: null },
  { no: '10', name: 'Tasmeya Tower', location: 'Opp. Millennium Hospital, Mumbra', scale: 'G+16 · 2 wings', value: '₹1.65 Cr', work: 'Structural works', status: 'Completed', type: 'Residential', img: null },
  { no: '11', name: 'Sanskriti Veg Restaurant', location: 'Goregaon (W), Mumbai', scale: 'Restaurant', value: '₹32 L', work: FITOUT, status: 'Completed', type: 'Hospitality', img: null },
  { no: '12', name: 'Darvesh Mahal CHS', location: 'Mohammed Ali Road, Mumbai', scale: '6 storeys · residence', value: '₹28 L', work: 'Renovation, restoration', status: 'Completed', type: 'Restoration', img: null },
  { no: '13', name: 'Zakariya Manzil', location: 'I.M.M. Road, Masjid Bunder (W), Mumbai', scale: '4 storeys · residence', value: '₹22 L', work: 'Renovation, restoration', status: 'Completed', type: 'Restoration', img: null },
  { no: '14', name: 'Mad Over Donuts, Inorbit Mall', location: 'Vashi, Navi Mumbai', scale: 'Restaurant', value: '₹29 L', work: FITOUT, status: 'Completed', type: 'Commercial', img: IMG.modVashi, client: 'Himesh Foods', year: '2011' },
  { no: '15', name: 'Mad Over Donuts, Korum Mall', location: 'Ghodbunder Road, Thane (W)', scale: 'Restaurant', value: '₹33 L', work: FITOUT, status: 'Completed', type: 'Commercial', img: null, client: 'Himesh Foods' },
  { no: '16', name: 'Mad Over Donuts, Chapel Road', location: 'Bandra (W), Mumbai', scale: 'Restaurant', value: '₹30 L', work: FITOUT, status: 'Completed', type: 'Commercial', img: null, client: 'Himesh Foods' },
  { no: '17', name: 'Mad Over Donuts, Amanora Town Centre', location: 'Magarpatta, Pune', scale: 'Restaurant', value: '₹65 L', work: FITOUT, status: 'Completed', type: 'Commercial', img: IMG.modAmanora, client: 'Himesh Foods', year: '2011' },
  { no: '18', name: 'Mad Over Donuts, Kumar Pacific Mall', location: 'Swargate, Pune', scale: 'Restaurant', value: '₹47 L', work: FITOUT, status: 'Completed', type: 'Commercial', img: IMG.modKumar, client: 'Himesh Foods', year: '2011' },
  { no: '19', name: 'Mad Over Donuts, Phoenix Marketcity', location: 'Whitefield, Bengaluru', scale: 'Restaurant', value: '₹63 L', work: FITOUT, status: 'Completed', type: 'Commercial', img: IMG.modPhoenix, client: 'Himesh Foods', year: '2011', imgs: [IMG.modPhoenix, IMG.modPhoenix2] },
  { no: '20', name: 'Kamla Mills, commercial building', location: 'Lower Parel, Mumbai', scale: 'Commercial · 6 slabs', value: '₹1.42 Cr', work: 'RCC work', status: 'Completed', type: 'Commercial', img: null, client: 'Kamla Group' },
  { no: '21', name: 'Kamla Mills, basement', location: 'Lower Parel, Mumbai', scale: 'Basement · commercial', value: '₹1.60 Cr', work: 'Waterproofing', status: 'Completed', type: 'Commercial', img: null, client: 'Kamla Group' },
  { no: '22', name: 'Malik Residency', location: 'Mumbra', scale: '2 towers · 15 storeys each', value: '₹95 L', work: 'Plastering, painting', status: 'Completed', type: 'Residential', img: null, client: 'United Construction' },
  { no: '23', name: 'Shanti & Santosh', location: 'Andheri, Mumbai', scale: '7-storey SRA + 14-storey sale building', value: '₹60 L', work: 'Structural work', status: 'Completed', type: 'Residential', img: null, client: 'Shanti & Santosh Developers' },
  { no: '24', name: 'Royal Heritage', location: 'Gorai, Mumbai', scale: '14 storeys', value: '₹36 L', work: 'Structural work', status: 'Completed', type: 'Residential', img: null, client: 'Kunal Builders' },
  { no: '25', name: 'Trupti CHS', location: 'Goregaon, Mumbai', scale: '13 storeys', value: '₹34 L', work: 'Civil work', status: 'Completed', type: 'Residential', img: null, client: 'Anka Enterprises' },
  { no: '26', name: 'ITC Hotel Grand Chola', location: '63 Mount Road, Guindy, Chennai', scale: 'Luxury hotel · 2,50,000 sq.ft', value: '₹2.37 Cr', work: FITOUT, status: 'Completed', type: 'Hospitality', img: IMG.itcNight, client: 'ITC Hotels', year: '2013', headline: 'Turnkey civil, MEP and furniture work for a 2,50,000 sq.ft luxury hotel', imgs: [IMG.itcNight, IMG.itcCourtyard, IMG.itcLobby] },
  { no: '27', name: 'Happy Birthday cake shop', location: 'Ghodbunder Road, Thane (W)', scale: 'Restaurant', value: '₹30 L', work: FITOUT, status: 'Completed', type: 'Commercial', img: IMG.happyBirthday, client: 'The Fabulous Cake Company', year: '2013' },
  { no: '28', name: 'Natalwala Building', location: 'Cadell Road, Mahim (W), Mumbai', scale: '3 storeys · A & B wings', value: '₹82 L', work: 'Waterproofing, restoration', status: 'Completed', type: 'Restoration', img: null },

  { no: '29', name: 'Ganga Vihar', location: 'Marine Drive, Mumbai', scale: '5 storeys · A & B wings', value: '₹1.85 Cr', work: 'Waterproofing, restoration', status: 'In Progress', type: 'Restoration', img: IMG.gangaVihar, client: 'Dana Bhai Jewelers', headline: 'Restoring an A & B wing residence on Marine Drive', imgs: [IMG.gangaVihar, IMG.gangaVihar2] },
  { no: '30', name: 'Gustad Chamber', location: 'L.N. Jadhav Marg, Mumbai', scale: '4 storeys · A & B wings', value: '₹1.25 Cr', work: 'Waterproofing, restoration', status: 'In Progress', type: 'Restoration', img: null },
  { no: '31', name: 'Sheryar Baugh, C wing', location: 'Babulla Tank Road, Mumbai', scale: '6 storeys · residence', value: '₹1.18 Cr', work: 'Waterproofing, restoration', status: 'In Progress', type: 'Restoration', img: null },
  { no: '32', name: 'Eby Castle', location: 'Mohammed Ali Road, Mumbai', scale: '7 storeys · residence', value: '₹1.10 Cr', work: 'Waterproofing, restoration', status: 'In Progress', type: 'Restoration', img: null },
  { no: '33', name: 'Kapur Mahal', location: 'Netaji Subhash Road, Marine Drive, Mumbai', scale: 'G+5 · residence', value: '₹2.44 Cr', work: 'Waterproofing, restoration', status: 'In Progress', type: 'Restoration', img: IMG.kapurMahal, year: '2019', headline: 'Waterproofing and restoration of a Marine Drive residence', imgs: [IMG.kapurMahal, IMG.kapurMahal2] },
  { no: '34', name: 'MRIDC Corporate Office', location: 'Hoechst House, Nariman Point, Mumbai', scale: 'Corporate office', value: '₹2.10 Cr', work: FITOUT, status: 'In Progress', type: 'Commercial', img: null, client: 'MRIDC', year: '2019' },
  { no: '35', name: 'Hasni Villa', location: 'National Highway 11, Sikar, Rajasthan', scale: 'Private villa', value: '₹6.60 Cr', work: 'Civil, structural, waterproofing, electrical, plumbing, furniture', status: 'Completed', type: 'Residential', img: IMG.hasniVillaNow, year: 'Started 2019', client: 'Mr. Mohammed Yusuf Imamuddin', headline: 'A ₹6.60 Cr private villa, built by Alka from foundation to finish', imgs: [IMG.hasniVillaNow, IMG.hasniVilla, IMG.hasniVillaSite] },
];

// Marine Drive and Andheri first: premium Mumbai addresses with real photos.
export const featured = ['33', '29', '26', '01', '02', '35'].map(
  (n) => projects.find((p) => p.no === n)
);

export const services = [
  {
    k: '01',
    title: 'Structural Works (RCC)',
    body: 'Reinforced concrete framing, podium decks, and slab and column strengthening, built to IS code under our own supervisors with third-party testing.',
    refs: ['Kamla Mills, Lower Parel', 'Tasmeya Tower, Mumbra'],
    img: IMG.hasniVillaSite,
  },
  {
    k: '02',
    title: 'Waterproofing & Restoration',
    body: 'Waterproofing for terraces, podiums, basements and façades, plus structural repair of ageing RCC. Most of our housing society and heritage work falls here.',
    refs: ['Kapur Mahal, Marine Drive', 'Ganga Vihar, Marine Drive', 'Infiniti Super Mall'],
    img: IMG.kapurMahal2,
  },
  {
    k: '03',
    title: 'Turnkey Fit-Outs',
    body: 'Civil, electrical, plumbing, furniture and fire alarm work under one contract and one schedule, with one team answerable for all of it.',
    refs: ['Mad Over Donuts, 7 outlets', 'MRIDC office, Nariman Point'],
    img: IMG.modPhoenix2,
  },
  {
    k: '04',
    title: 'Plastering & Painting',
    body: 'Internal and external plaster, texture and protective coating systems at high-rise scale, with full scaffold and safety management.',
    refs: ['Palm Court, Malad', 'Malik Residency, Mumbra'],
    img: IMG.palmCourt2,
  },
  {
    k: '05',
    title: 'Renovation & Restoration',
    body: 'Renovation of heritage and residential buildings while people still live in them. We phase the work, control dust and plan around residents.',
    refs: ['Anand CHS, Mahim', 'Natalwala Building, Mahim'],
    img: IMG.gangaVihar2,
  },
  {
    k: '06',
    title: 'Interior & Exterior Finishing',
    body: 'Joinery, stone, cladding, false ceilings and façade finishing to hotel-grade tolerances. This is the work visitors see and touch.',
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
  { name: 'Mumbai', projects: 25, x: 26, y: 62 },
  { name: 'Thane & Navi Mumbai', projects: 5, x: 30, y: 57 },
  { name: 'Pune', projects: 2, x: 36, y: 66 },
  { name: 'Bangalore', projects: 1, x: 44, y: 82 },
  { name: 'Chennai', projects: 1, x: 55, y: 83 },
  { name: 'Rajasthan', projects: 1, x: 27, y: 36 },
];

export const galleryShots = [
  { img: IMG.kapurMahal2, title: 'Kapur Mahal', meta: 'Marine Drive · waterproofing & restoration' },
  { img: IMG.gangaVihar, title: 'Ganga Vihar', meta: 'Marine Drive · waterproofing & restoration' },
  { img: IMG.itcNight, title: 'ITC Grand Chola', meta: 'Chennai · 2,50,000 sq.ft' },
  { img: IMG.infiniti2, title: 'Infiniti Super Mall', meta: 'Andheri (W) · waterproofing' },
  { img: IMG.palmCourt, title: 'Palm Court', meta: 'Malad (W) · G+14, plastering & waterproofing' },
  { img: IMG.itcLobby, title: 'ITC Grand Chola, lobby', meta: 'Chennai · civil, MEP, furniture, FAS' },
  { img: IMG.hasniVillaSite, title: 'Hasni Villa', meta: 'Sikar, Rajasthan · built by Alka' },
  { img: IMG.modPhoenix2, title: 'Mad Over Donuts', meta: 'Phoenix Marketcity, Bengaluru · turnkey' },
  { img: IMG.itcCourtyard, title: 'ITC Grand Chola, courtyard', meta: 'Chennai · luxury hotel' },
  { img: IMG.seawoods, title: 'Seawoods', meta: 'Borivali (W) · 6 wings, waterproofing' },
  { img: IMG.modAmanora, title: 'Mad Over Donuts', meta: 'Amanora Town Centre, Pune · turnkey' },
  { img: IMG.happyBirthday, title: 'Happy Birthday cake shop', meta: 'Thane (W) · turnkey fit-out' },
];
