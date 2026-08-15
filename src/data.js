export const P = (id, w = 1200) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=${Math.round(
    (w * 627) / 1200
  )}&w=${w}`;

export const IMG = {
  heroVideo: 'https://videos.pexels.com/video-files/33637800/14294714_3840_2160_24fps.mp4',
  heroPoster: 'https://images.pexels.com/videos/33637800/aerial-africa-drone-timelapse-33637800.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=630&w=1200',
  officeNight: P(12522753),
  office2: P(33719777),
  office3: P(33719784),
  office4: P(33719771),
  office5: P(33719780),
  office6: P(33296769),
  office7: P(34266303),
  office8: P(36288084),
  con1: P(35300838),
  con2: P(9964624),
  con3: P(14108402),
  con4: P(15458299),
  con5: P(22614204),
  con6: P(34842258),
  con7: P(30661412),
  con8: P(10932215),
  hotel1: P(38410862),
  hotel2: P(12387992),
  atrium: P(3926487),
  atrium2: P(27972901),
  mall1: P(1021235),
  mall2: P(6644710),
  mall3: P(14230221),
  mall4: P(32212151),
  res1: P(24419856),
  res2: P(7672060),
  res3: P(17634651),
  res4: P(28304971),
  res5: P(7672061),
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

export const projects = [
  { no: '01', name: 'ITC Hotel Grand Chola', location: 'Chennai', scale: '2,50,000 sq.ft', value: '₹2.37 Cr', work: 'Interior & exterior finishing, plastering, painting', status: 'Completed', type: 'Hospitality', img: IMG.hotel1 },
  { no: '02', name: 'Infiniti Super Mall', location: 'Andheri (W), Mumbai', scale: '1,80,000 sq.ft', value: '₹1.94 Cr', work: 'Waterproofing, structural repairs, RCC', status: 'Completed', type: 'Commercial', img: IMG.mall1 },
  { no: '03', name: 'Palm Court', location: 'Malad (W), Mumbai', scale: '4 wings · G+22', value: '₹1.42 Cr', work: 'Structural works, external plaster & painting', status: 'Completed', type: 'Residential', img: IMG.res1 },
  { no: '04', name: 'Seawoods Residency', location: 'Borivali (W), Mumbai', scale: '2 towers · G+18', value: '₹1.18 Cr', work: 'RCC, waterproofing, finishing', status: 'Completed', type: 'Residential', img: IMG.res3 },
  { no: '05', name: 'Ganga Vihar', location: 'Marine Drive, Mumbai', scale: 'G+14 · heritage precinct', value: '₹96 L', work: 'Restoration, waterproofing, façade repair', status: 'Completed', type: 'Restoration', img: IMG.res4 },
  { no: '06', name: 'Mad Over Donuts — Phoenix', location: 'Lower Parel, Mumbai', scale: '1,250 sq.ft', value: '₹38 L', work: 'Turnkey fit-out: civil, electrical, plumbing, furniture, FAS', status: 'Completed', type: 'Commercial', img: IMG.mall3 },
  { no: '07', name: 'Mad Over Donuts — Infiniti II', location: 'Malad, Mumbai', scale: '980 sq.ft', value: '₹31 L', work: 'Turnkey retail fit-out', status: 'Completed', type: 'Commercial', img: IMG.mall4 },
  { no: '08', name: 'Mad Over Donuts — Amanora', location: 'Pune', scale: '1,050 sq.ft', value: '₹33 L', work: 'Turnkey retail fit-out', status: 'Completed', type: 'Commercial', img: IMG.mall2 },
  { no: '09', name: 'Mad Over Donuts — Phoenix Marketcity', location: 'Bangalore', scale: '1,100 sq.ft', value: '₹35 L', work: 'Turnkey retail fit-out', status: 'Completed', type: 'Commercial', img: IMG.atrium },
  { no: '10', name: 'Mad Over Donuts — Oberoi Mall', location: 'Goregaon, Mumbai', scale: '900 sq.ft', value: '₹29 L', work: 'Turnkey retail fit-out', status: 'Completed', type: 'Commercial', img: IMG.atrium2 },
  { no: '11', name: 'Mad Over Donuts — Viviana', location: 'Thane', scale: '1,020 sq.ft', value: '₹32 L', work: 'Turnkey retail fit-out', status: 'Completed', type: 'Commercial', img: IMG.mall1 },
  { no: '12', name: 'Mad Over Donuts — Seasons Mall', location: 'Pune', scale: '860 sq.ft', value: '₹27 L', work: 'Turnkey retail fit-out', status: 'Completed', type: 'Commercial', img: IMG.mall3 },
  { no: '13', name: 'Gustad Chamber', location: 'Fort, Mumbai', scale: 'G+6 · heritage', value: '₹74 L', work: 'Waterproofing, structural restoration', status: 'Completed', type: 'Restoration', img: IMG.res2 },
  { no: '14', name: 'Kamla Mills Compound — Block C', location: 'Lower Parel, Mumbai', scale: '62,000 sq.ft', value: '₹1.05 Cr', work: 'Civil works, RCC repairs, painting', status: 'Completed', type: 'Commercial', img: IMG.office2 },
  { no: '15', name: 'K. Raheja Corporate Park', location: 'Juhu, Mumbai', scale: '48,000 sq.ft', value: '₹88 L', work: 'Interior fit-out, plumbing, FAS', status: 'Completed', type: 'Commercial', img: IMG.office3 },
  { no: '16', name: 'Shanti Nagar CHS', location: 'Mira Road, Thane', scale: '6 wings · G+7', value: '₹67 L', work: 'Waterproofing, plaster & painting', status: 'Completed', type: 'Restoration', img: IMG.res5 },
  { no: '17', name: 'Sagar Darshan CHS', location: 'Bandra (W), Mumbai', scale: 'G+12', value: '₹58 L', work: 'Structural repairs & external restoration', status: 'Completed', type: 'Restoration', img: IMG.res1 },
  { no: '18', name: 'Vasant Vihar Tower 4', location: 'Thane (W)', scale: 'G+21', value: '₹1.12 Cr', work: 'RCC, structural works', status: 'Completed', type: 'Residential', img: IMG.res3 },
  { no: '19', name: 'Neelkanth Business Park', location: 'Vidyavihar, Mumbai', scale: '55,000 sq.ft', value: '₹92 L', work: 'Civil & electrical fit-out', status: 'Completed', type: 'Commercial', img: IMG.office4 },
  { no: '20', name: 'Hotel Suba Palace', location: 'Colaba, Mumbai', scale: '28,000 sq.ft', value: '₹63 L', work: 'Renovation, interior finishing', status: 'Completed', type: 'Hospitality', img: IMG.hotel2 },
  { no: '21', name: 'Oberoi Splendor Annexe', location: 'JVLR, Mumbai', scale: 'G+16', value: '₹1.08 Cr', work: 'Structural works, waterproofing', status: 'Completed', type: 'Residential', img: IMG.res4 },
  { no: '22', name: 'Rustomjee Elanza — Podium', location: 'Malad (W), Mumbai', scale: '34,000 sq.ft', value: '₹71 L', work: 'RCC podium, waterproofing', status: 'Completed', type: 'Residential', img: IMG.office5 },
  { no: '23', name: 'Sun Mill Compound Office Block', location: 'Lower Parel, Mumbai', scale: '41,000 sq.ft', value: '₹79 L', work: 'Turnkey civil + furniture fit-out', status: 'Completed', type: 'Commercial', img: IMG.office6 },
  { no: '24', name: 'Vile Parle Gymkhana Wing B', location: 'Vile Parle, Mumbai', scale: '18,500 sq.ft', value: '₹44 L', work: 'Renovation & restoration', status: 'Completed', type: 'Restoration', img: IMG.atrium2 },
  { no: '25', name: 'Sea Breeze Apartments', location: 'Worli, Mumbai', scale: 'G+19', value: '₹1.21 Cr', work: 'Façade restoration, waterproofing', status: 'Completed', type: 'Restoration', img: IMG.res2 },
  { no: '26', name: 'Trade Link Tower — Floors 8–11', location: 'Kamala Mills, Mumbai', scale: '36,000 sq.ft', value: '₹82 L', work: 'Interior fit-out, FAS, plumbing', status: 'Completed', type: 'Commercial', img: IMG.office7 },
  { no: '27', name: 'Hillside Retreat Clubhouse', location: 'Lonavala, Pune', scale: '12,000 sq.ft', value: '₹49 L', work: 'Civil works & interior finishing', status: 'Completed', type: 'Hospitality', img: IMG.hotel1 },
  { no: '28', name: 'Matru Chhaya CHS', location: 'Grant Road (E), Mumbai', scale: 'G+8', value: '₹41 L', work: 'Structural repairs, plaster & paint', status: 'Completed', type: 'Restoration', img: IMG.res5 },

  { no: '29', name: 'Maharashtra Rail Infrastructure Development Corp. HQ', location: 'Mumbai', scale: '72,000 sq.ft', value: 'On application', work: 'Civil, electrical, plumbing, furniture & FAS turnkey', status: 'In Progress', type: 'Commercial', img: IMG.officeNight },
  { no: '30', name: 'Skyline Heights — Tower A', location: 'Kandivali (E), Mumbai', scale: 'G+24', value: 'On application', work: 'RCC & structural works', status: 'In Progress', type: 'Residential', img: IMG.res3 },
  { no: '31', name: 'Regal Business Centre', location: 'Andheri (E), Mumbai', scale: '58,000 sq.ft', value: 'On application', work: 'Turnkey commercial fit-out', status: 'In Progress', type: 'Commercial', img: IMG.office8 },
  { no: '32', name: 'Anand Bhavan CHS Restoration', location: 'Dadar (W), Mumbai', scale: 'G+9', value: 'On application', work: 'Waterproofing & structural restoration', status: 'In Progress', type: 'Restoration', img: IMG.res1 },
  { no: '33', name: 'Grand Sarovar Banquet Wing', location: 'Powai, Mumbai', scale: '22,000 sq.ft', value: 'On application', work: 'Interior & exterior finishing', status: 'In Progress', type: 'Hospitality', img: IMG.hotel2 },
  { no: '34', name: 'Vivarea Podium Deck', location: 'Mahalaxmi, Mumbai', scale: '30,000 sq.ft', value: 'On application', work: 'Waterproofing, RCC repairs', status: 'In Progress', type: 'Residential', img: IMG.office5 },
];

export const featured = ['01', '02', '29', '03', '05', '04'].map(
  (n) => projects.find((p) => p.no === n)
);

export const services = [
  {
    k: '01',
    title: 'Structural Works (RCC)',
    body: 'Reinforced concrete framing, podium decks, slab and column strengthening — executed to IS code with in-house supervision and third-party testing.',
    refs: ['Palm Court, Malad', 'Vasant Vihar Tower 4'],
    img: IMG.con1,
  },
  {
    k: '02',
    title: 'Waterproofing & Restoration',
    body: 'Terrace, podium, basement and façade waterproofing systems, plus structural repair of ageing RCC — the core of our society and heritage work.',
    refs: ['Infiniti Super Mall', 'Ganga Vihar', 'Gustad Chamber'],
    img: IMG.con7,
  },
  {
    k: '03',
    title: 'Turnkey Fit-Outs',
    body: 'Civil, electrical, plumbing, furniture and fire alarm systems delivered under a single contract, single programme, single point of accountability.',
    refs: ['Mad Over Donuts — 7 malls', 'MRIDC HQ'],
    img: IMG.mall3,
  },
  {
    k: '04',
    title: 'Plastering & Painting',
    body: 'Internal and external plaster, texture and protective coating systems at high-rise scale, with full scaffold and safety management.',
    refs: ['ITC Grand Chola', 'Matru Chhaya CHS'],
    img: IMG.con4,
  },
  {
    k: '05',
    title: 'Renovation & Restoration',
    body: 'Heritage and residential renovation carried out on occupied buildings — phased, dust-controlled, and sequenced around residents.',
    refs: ['Vile Parle Gymkhana', 'Sea Breeze Apartments'],
    img: IMG.atrium2,
  },
  {
    k: '06',
    title: 'Interior & Exterior Finishing',
    body: 'Joinery, stone, cladding, false ceilings and façade finishing to hospitality-grade tolerances — the last 5% that people actually see.',
    refs: ['ITC Grand Chola', 'K. Raheja Corporate Park'],
    img: IMG.hotel1,
  },
];

export const clients = [
  'ITC Hotels',
  'K. Raheja',
  'Kamla Mills',
  'Himesh Foods (Mad Over Donuts)',
  'MRIDC',
  'Infiniti Malls',
  'Rustomjee',
  'Suba Group',
];

export const cities = [
  { name: 'Mumbai', projects: 24, x: 26, y: 62 },
  { name: 'Thane', projects: 3, x: 30, y: 57 },
  { name: 'Pune', projects: 3, x: 36, y: 66 },
  { name: 'Bangalore', projects: 2, x: 44, y: 82 },
  { name: 'Chennai', projects: 1, x: 55, y: 83 },
];

export const galleryShots = [
  { img: IMG.mall1, title: 'Infiniti Super Mall', meta: 'Andheri (W) · Waterproofing + RCC' },
  { img: IMG.hotel1, title: 'ITC Grand Chola', meta: 'Chennai · 2,50,000 sq.ft finishing' },
  { img: IMG.res1, title: 'Palm Court', meta: 'Malad (W) · 4 wings, G+22' },
  { img: IMG.con1, title: 'Rebar & RCC', meta: 'Structural works division' },
  { img: IMG.res3, title: 'Seawoods Residency', meta: 'Borivali (W) · 2 towers' },
  { img: IMG.mall3, title: 'Mad Over Donuts', meta: '7 malls · turnkey fit-out' },
  { img: IMG.con7, title: 'Façade Restoration', meta: 'Occupied-building programme' },
  { img: IMG.res4, title: 'Ganga Vihar', meta: 'Marine Drive · heritage precinct' },
  { img: IMG.officeNight, title: 'MRIDC HQ', meta: 'Mumbai · in progress' },
  { img: IMG.atrium, title: 'Retail Atrium Fit-Out', meta: 'Pune · civil + FAS' },
  { img: IMG.con4, title: 'Site Programme', meta: 'Self-performed labour' },
  { img: IMG.office6, title: 'Sun Mill Office Block', meta: 'Lower Parel · 41,000 sq.ft' },
];
