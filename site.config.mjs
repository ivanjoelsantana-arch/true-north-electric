// site.config.mjs: True North Electric (Morden, MB)
// Every review below is real and quoted from its source (light typo fixes only).
// Every photo and clip is the company's own (website media + their 2022 Business of the Year film).
// Style: A (ambient hero loop cut from their own film) + F (scroll push-through down their warehouse aisle).

export default {
  slug: 'true-north-electric',
  template: 'tne',
  style: 'A',
  wm: 'True North Electric',
  concept: 'Licensed Electricians in Morden, MB',
  title: 'True North Electric | Licensed Electricians in Morden, Manitoba',
  description: 'Family-owned journeyman electricians in Morden, MB since 2012. Residential, farm, commercial and industrial. We call back, we show up, we clean up. Call 204.822.4012.',

  // ---- design (OKLCH; one committed accent = their maple-leaf red #ed1c24) ----
  // Scene: a homeowner in a dark Manitoba kitchen at 9pm in January, the breaker just tripped,
  // scrolling on their phone for someone who will actually answer. Cold night, one warm red signal.
  font: 'Archivo:ital,wdth,wght@0,62..125,100..900;1,62..125,100..900&family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500',
  bg: 'oklch(0.165 0.014 255)',
  bg2: 'oklch(0.2 0.016 255)',
  bg3: 'oklch(0.245 0.018 255)',
  ink: 'oklch(0.965 0.006 250)',
  muted: 'oklch(0.74 0.016 250)',
  dim: 'oklch(0.58 0.016 250)',
  accent: 'oklch(0.603 0.235 26)',
  snow: 'oklch(0.962 0.006 250)',
  snowInk: 'oklch(0.21 0.016 255)',

  contact: {
    phone: '204.822.4012', tel: '+12048224012',
    tollfree: '844.247.1038', telTF: '+18442471038',
    emergency: '204.823.2992', telEm: '+12048232992',
    street: '805 Stephen Street', city: 'Morden, MB R6M 1G2',
    map: 'https://www.google.com/maps/place/True+North+Electric/@49.1899303,-98.1131947,17z',
    hours: [['Monday to Thursday', '8AM to 5PM'], ['Friday', '8AM to 4PM'], ['Emergencies', '24 hours']],
  },

  hero: {
    eye: 'Morden, Manitoba · Local & family owned since 2012',
    lines: ['We call back.', 'We show up.', 'We <em>clean up.</em>'],
    sub: 'Journeyman electricians for homes, farms and industry in Morden and area. Plain-English answers, honest quotes, and a job site you’d never know we were on.',
    cta: 'Get my free quote',
    proof: [
      { img: 'boty', b: '2022 Business of the Year', s: 'Morden Chamber of Commerce' },
      { b: '20+ years', s: 'Journeyman-owned and led' },
      { b: 'Same-day', s: 'Service available' },
      { b: '24 / 7', s: 'Emergency line 204.823.2992' },
    ],
  },

  ticker: ['Same-day service', 'Panel upgrades', 'LED lighting', 'Farm wiring', 'Emergency repairs', 'Outlets & switches', 'Smoke detectors', 'AFCI upgrades', 'Fire alarms', 'Underground cable locates', 'Commercial installs', 'Counter sales'],

  agitate: {
    lab: 'Let’s be honest',
    h: 'You don’t need another electrician. You need one who <em>picks up the phone.</em>',
    p: 'If you’ve hired a contractor before, you know how it goes. Here’s everything we decided, a long time ago, we’d never do to a customer.',
    list: ['Voicemail, then silence.', 'The no-show morning.', 'Jargon instead of answers.', 'Quote roulette.', 'Dust and wire scraps everywhere.', '“Too small to bother with.”'],
    close: 'Eleven people. One shop on Stephen Street. And one standard on every job, no matter the size: <b>quality, safety and integrity.</b>',
  },

  objHead: { lab: 'The six worries', h: 'Your biggest worries about hiring a contractor. <em>Answered by people who had them.</em>' },

  objections: [
    {
      rail: 'Calling back',
      q: 'Will you actually call me back, or am I going to have to chase you?',
      a: 'A real person answers. <em>Sometimes it’s the owner.</em>',
      p: 'Call <a href="tel:+12048224012">204.822.4012</a> during office hours and you’ll reach our front desk here in Morden, not an answering service three provinces away. You might even get Bryan, our owner, who’s been a journeyman electrician for over 20 years and still answers his own phone. After hours? Our 24-hour emergency line is <a href="tel:+12048232992">204.823.2992</a>. Save it now. You’ll thank us in February.',
      media: { type: 'video', src: 'phone', cap: 'Bryan Rutledge, owner and journeyman, on the phone at our Stephen Street office.' },
      reviews: ['patricia', 'laueie'],
      chips: ['Front desk in Morden', '24-hour emergency line', 'Toll-free 844.247.1038'],
    },
    {
      rail: 'Showing up',
      q: 'Are you actually going to show up, or did I take the morning off for nothing?',
      a: 'When we book a time, <em>we keep it.</em>',
      p: 'No-shows happen when a one-truck outfit books three jobs into the same morning and hopes you won’t notice. We run a crew of eleven, with four journeymen and six apprentices, out of our own shop and our own vans. That’s how we keep our word on timing, and how we can offer same-day service when your problem can’t wait. If anything changes, you’ll hear it from us first.',
      media: { type: 'video', src: 'van', cap: 'The van you’ll see in your driveway. Our number is painted on the side for a reason.' },
      reviews: ['kyle'],
      chips: ['Same-day service available', '4 journeymen, 6 apprentices', 'Our own fleet'],
    },
    {
      rail: 'Plain English',
      q: 'Will you explain what’s wrong, or just bury me in jargon?',
      a: 'We’ll show you the problem, what it means, and your options. <em>In plain English.</em>',
      p: 'Educating our customers is written right into how we run this company. You’ll know what failed, why it failed, what a proper fix costs, and what can safely wait. No scare tactics. No “it’s complicated.” And if an upgrade will actually lower your power bill, we’ll walk you through the math before you spend a cent.',
      media: { type: 'video', src: 'plans', cap: 'Walking through the plan before a single wire gets pulled.' },
      reviews: ['shewfelt'],
      chips: ['Plain-English walkthrough', 'Options, not ultimatums', 'Energy-saving advice'],
    },
    {
      rail: 'Honest quotes',
      q: 'Are you going to throw out a crazy-high quote and see if it sticks?',
      a: 'One honest number. <em>Then the bill matches it.</em>',
      p: 'Here’s how quote roulette works: a contractor who doesn’t really want your job prices it sky-high, and if you say yes anyway, great for them. We don’t play that game. You get a clear price before we start, and if something changes once the walls are open, we talk to you before we spend a dollar of your money. If there’s a rebate you qualify for, we’ll find it and handle the paperwork.',
      media: { type: 'stat' },
      reviews: ['reg'],
      chips: ['Clear price up front', 'No surprise add-ons', 'Rebate paperwork handled'],
    },
    {
      rail: 'Clean job',
      q: 'Am I going to be cleaning up dust and wire scraps after you leave?',
      a: 'You’ll know we were there <em>because the lights work.</em>',
      p: 'Offcuts and wire scraps leave with us. Cover plates go back on. Panels get labelled properly (it’s literally one of our services). And the clean-up happens before we tell you we’re done, not after you find the mess. Job-site cleanliness is one of the things we’re known for, and one of the words our customers use most when they review us.',
      media: { type: 'image', src: 'neat-panel', cap: 'Even the parts you’ll never see. A True North panel, wired and dressed.' },
      reviews: ['brad'],
      chips: ['Scraps leave with us', 'Panels labelled', '“Cleanliness” is a top theme in our Google reviews'],
    },
    {
      rail: 'Small jobs',
      q: 'It’s only a small job. Will you even bother quoting it?',
      a: 'One outlet. One light. One breaker that keeps tripping. <em>Yes.</em>',
      p: 'A new light, an extra plug, a smoke detector, a breaker that won’t stay on: we’ll quote it, book it and treat it with the same care as a 3M Canada install. And if you’re handy and just need the part, come see us at the counter at 805 Stephen Street. We’ve probably got it on the shelf.',
      media: { type: 'video', src: 'parts', cap: 'Our own stock on Stephen Street. If you just need the part, it’s probably right here.' },
      reviews: ['allison'],
      chips: ['Outlets & switches', 'Smoke detectors', 'Breakers & LED swaps', 'Counter sales'],
    },
  ],

  // Access Event Centre, City of Morden. Source: Efficiency Manitoba project feature, Sept 25 2026.
  stat: {
    k: 'Case file · Access Event Centre, City of Morden',
    big: '$101,000+',
    lbl: 'Efficiency Manitoba incentive on the rink LED upgrade. We handled the application, start to finish.',
    rows: [['126,000 kWh', 'saved every year'], ['$6,300', 'estimated yearly savings']],
    src: 'https://efficiencymb.ca/articles/project-feature-access-event-centre/',
  },

  midCta: { h: 'Still worried about something? <em>Just ask.</em>', p: 'Call and ask us anything. Worst case, you get a free, honest opinion from a licensed electrician.' },

  push: {
    k: 'Inside 805 Stephen Street',
    caps: [
      { k: 'Our own shop', h: 'Not a truck and<br>a cell phone. A real <em>shop.</em>', from: 0.08, to: 0.36 },
      { k: 'Counter sales', h: 'The part you need is<br>already on the <em>shelf.</em>', from: 0.4, to: 0.68 },
      { k: 'Since 2012', h: 'Built in Morden.<br>Staying <em>local.</em>', from: 0.72, to: 0.98 },
    ],
  },

  revHead: { lab: 'Reviews', h: 'Don’t take our word for it. <em>Take theirs.</em>', p: 'Real reviews from Google, Homefield and the customers who hired us. Drag, swipe, or just let them roll.' },

  reviews: [
    { id: 'allison', name: 'Allison Braun', src: 'Google', stars: 5, hl: 'We were very surprised at the final bill... it felt like a Sale Price!',
      text: 'I am so happy with the lights installed in our ensuite. I received an electric lighted, magnifying mirror that they wired in, and we had a light installed in the shower. Makes me feel like my bathroom is from a 5 ✨ hotel!! Oh, and they changed our old fluorescent basement fixtures to accommodate LED bulbs. The lighting is nicer and less expensive. We were very surprised at the final bill... it felt like a Sale Price! Thank you True North Electric!' },
    { id: 'reg', name: 'Reg Braun', src: 'Google', stars: 5, hl: 'price came in right in line with the estimate.',
      text: 'We had them install recessed lighting throughout our main floor. Great experience from start to finish. Friendly, professional, and clean. Meticulous attention to detail and price came in right in line with the estimate.' },
    { id: 'shewfelt', name: 'Bruce & Bev Shewfelt', src: 'Customer', stars: 5, hl: 'They were extremely helpful in determining placement of switches, plugs and lights and making suggestions',
      text: 'True North Electric completed all the electrical work on our house rebuild. They were extremely helpful in determining placement of switches, plugs and lights and making suggestions like a door magnet operated light in our hall coat closet, and implementing backlighting to our feature wall. They completed the electrical work efficiently and neatly and worked well with our contractor to keep the construction schedule on track.' },
    { id: 'patricia', name: 'Patricia', src: 'Homefield', stars: 5, hl: 'Professional, prompt and no mess!',
      text: 'I’ve used TrueNorth Electric twice and on each occasion the work was excellent! Professional, prompt and no mess! You won’t find a better company.' },
    { id: 'kyle', name: 'Kyle Wiebe', org: 'Maverick Industries', src: 'Customer', stars: 5, hl: 'True North Electric delivers in a timely manner.',
      text: 'Maverick Industries has always put its trust in True North Electric to get the job done right. Whether it’s an electrical issue or expanding our facility, True North Electric delivers in a timely manner. Bryan and his team at True North Electric do amazing work and the attention to detail is exceptional.' },
    { id: 'brad', name: 'Brad Ritchie', src: 'Customer', stars: 5, hl: 'always clean up before they leave.',
      text: 'In dealing with Bryan and his team, it has always been a good experience for me. The work they do is professional. They are courteous and flexible and always clean up before they leave. I would say True North Electric is a worthy recipient of the 2022 Business of the Year Award.' },
    { id: 'laueie', name: 'Laueie Ouwehand', src: 'Google', stars: 4, hl: 'professional, clean, prompt and efficient.',
      text: 'Brian and the gang are number one: professional, clean, prompt and efficient.' },
    { id: 'stk', name: 'St. K.', src: 'Google', stars: 5, text: 'Thanks for everything Bryan and Team!' },
    { id: 'krushel', name: 'Chris Krushel', src: 'Google', stars: 5, text: '' },
    { id: 'wieler', name: 'Nicholas Wieler', src: 'Google', stars: 5, text: '' },
    { id: 'parisien', name: 'TJ Parisien', src: 'Google', stars: 5, text: '' },
    { id: 'hiebert', name: 'Corrie Hiebert', src: 'Google', stars: 4, text: '' },
  ],

  carousel: ['allison', 'krushel', 'reg', 'shewfelt', 'wieler', 'patricia', 'kyle', 'parisien', 'brad', 'laueie', 'hiebert', 'stk'],

  svcHead: { lab: 'What we do', h: 'Homes, farms and industry. <em>Done properly.</em>' },
  services: [
    { n: '01', h: 'Residential', img: 'brownstone-kitchen', p: 'New homes, renovations, panel upgrades, lighting and every small fix in between. From single rooms to multi-family developments.' },
    { n: '02', h: 'Farm', img: 'westfall', p: 'We know timely repairs are essential on a working farm. Barns, bins, shops, yard lighting and underground runs, done on your schedule.' },
    { n: '03', h: 'Commercial & Industrial', img: 'panel-crew', p: 'Tenant improvements, offices, restaurants and retail, plus the design, install and service of the industrial equipment that keeps a business running.' },
    { n: '04', h: 'Counter Sales', img: '', p: 'Handy and just need the part? Come see us at 805 Stephen Street for a wide selection of electrical products, and advice that’s free.' },
  ],
  serviceList: ['Same Day Service', 'Electric Repairs', 'Outlets & Switches', 'Panel Upgrades', 'Panel Labelling', 'Smoke Detectors', 'Electrical Remodeling', 'Electric Furnace Repairs', 'Commercial Repairs', 'Fire Alarms', 'Emergency Repairs', 'Underground Cable Locates', 'AFCI Upgrades', 'Circuit Breakers', 'LED Lighting', 'Commercial Installations'],

  strip: [
    { img: 'brownstone-living', k: 'Residential', h: 'Brownstone Estates', s: 'Photo: Mosaik Design', shape: 'wide' },
    { img: 'golden-valley', k: 'Farm', h: 'Golden Valley Farms', shape: 'tall' },
    { img: '3m', k: 'Industrial', h: '3M Canada', shape: 'tall' },
    { img: 'airport', k: 'Commercial', h: 'Morden Airport trenching', shape: 'tall' },
    { img: 'brownstone-bath', k: 'Residential', h: 'Brownstone Estates', s: 'Photo: Mosaik Design', shape: 'wide' },
    { img: 'jordan-mills', k: 'Industrial', h: 'Jordan Mills', shape: 'tall' },
    { img: 'signage', k: 'Commercial', h: 'Signage & exterior', shape: 'tall' },
  ],

  family: {
    lab: 'Local & family owned',
    h: 'Bryan and Jami-Lynn <em>Rutledge</em>, and the crew.',
    p: [
      'True North Electric started in 2012 as a small family-owned business. In 2018 we bought Glenron Electric and kept growing, without forgetting who we work for.',
      'Bryan has more than 20 years as a journeyman electrician. Today he leads a team of journeymen, apprentices, counter and office staff, all working out of the same shop in Morden, all focused on the same thing: exceptional service, with honesty and integrity, one customer relationship at a time.',
    ],
    team: [
      ['Bryan Rutledge', 'Owner, Journeyman Electrician'],
      ['Justin Hildebrand', 'Journeyman, Project Manager'],
      ['Tristan Loewen', 'Journeyman, Project Manager'],
      ['Russell Dyck', 'Journeyman Electrician'],
      ['Roger Wiebe', 'Apprentice Electrician'],
      ['Josh Dyck', 'Apprentice Electrician'],
      ['Gavin Funk', 'Apprentice Electrician'],
      ['Kayden Kelner', 'Apprentice Electrician'],
      ['Logan Wiebe', 'Apprentice Electrician'],
      ['Jacob Knelsen', 'Apprentice Electrician'],
      ['Annie Bergen', 'Administrative Assistant'],
    ],
  },

  quote: {
    lab: 'Free quote',
    h: 'Get a straight answer <em>today.</em>',
    p: 'Tell us what’s going on. We’ll call you back with a plain-English answer and an honest price. No pressure, no runaround, no job too small.',
    types: ['Residential', 'Farm', 'Commercial', 'Industrial', 'Not sure'],
    btn: 'Get my free quote',
  },

  foot: { h: 'Call the electricians <em>who call back.</em>' },
};
