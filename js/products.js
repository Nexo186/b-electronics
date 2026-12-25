/*
 * B product catalogue
 * ----------------------
 * One source of truth for the shop grid, product pages, cart and suggestions.
 * Prices are in whole US dollars.
 */
(function () {
  'use strict';

  window.B = window.B || {};

  window.B.products = [
    {
      id: 'halo-one',
      name: 'Halo One',
      category: 'audio',
      categoryLabel: 'Audio',
      price: 189,
      badge: 'Best seller',
      rating: 4.9,
      reviews: 214,
      tagline: 'Quiet the commute. Keep every detail.',
      shortDescription:
        'Adaptive noise-cancelling headphones with a 42-hour battery and memory-foam comfort.',
      description:
        'Halo One is built for the hours when you need to disappear into the work — or disappear from it. Dual microphones read the room 50,000 times a second, then cancel the drone without flattening the music. A 40 mm bio-cellulose driver keeps voices warm and cymbals honest. And when a call comes in, six beam-forming mics make sure you sound like you are at a desk, not in a tunnel.',
      image: 'images/halo-one.webp',
      imageAlt:
        'Illustration of Halo One over-ear headphones in charcoal with persimmon-orange ear cushions.',
      featured: true,
      highlights: [
        'Adaptive ANC with a natural transparency mode',
        '42 hours of playback; 5 hours from a 10-minute charge',
        'Multipoint Bluetooth 5.3 — two devices at once',
        'Memory-foam earcups wrapped in breathable knit'
      ],
      specs: [
        ['Drivers', '40 mm bio-cellulose'],
        ['Noise control', 'Adaptive ANC + transparency'],
        ['Battery', '42 hours (32 with ANC)'],
        ['Fast charge', '10 minutes = 5 hours'],
        ['Connectivity', 'Bluetooth 5.3, multipoint, USB-C, 3.5 mm'],
        ['Codecs', 'AAC, SBC, LDAC'],
        ['Weight', '268 g']
      ],
      box: [
        'Halo One headphones',
        'Felt travel case',
        'USB-C to USB-C charging cable',
        '3.5 mm audio cable',
        'Quick-start guide'
      ],
      stock: 'In stock — ships in 1–2 business days'
    },
    {
      id: 'pulse-buds',
      name: 'Pulse Buds',
      category: 'audio',
      categoryLabel: 'Audio',
      price: 79,
      badge: 'New',
      rating: 4.7,
      reviews: 86,
      tagline: 'Small buds. Long days.',
      shortDescription:
        'Pocketable true-wireless earbuds with 28-hour case battery and a warm, balanced sound.',
      description:
        'Pulse Buds disappear in your ears and get out of your way. Custom 11 mm drivers bring out the low end without smothering vocals, while a four-mic array keeps calls clear on windy corners. Tap to pause, hold to switch to low-latency mode for video, and drop them back in the pebble case for 20 more hours of listening.',
      image: 'images/pulse-buds.webp',
      imageAlt:
        'Illustration of Pulse Buds true-wireless earbuds resting in an open charcoal charging case.',
      featured: true,
      highlights: [
        '8 hours per charge, 28 hours with the case',
        'IPX5 sweat and splash resistance',
        'Four-mic call clarity with wind-noise reduction',
        'Wireless charging pebble case'
      ],
      specs: [
        ['Drivers', '11 mm dynamic'],
        ['Battery', '8 h buds / 28 h with case'],
        ['Fast charge', '10 minutes = 2 hours'],
        ['Water resistance', 'IPX5'],
        ['Connectivity', 'Bluetooth 5.3'],
        ['Codecs', 'AAC, SBC'],
        ['Weight', '4.6 g per bud / 38 g case']
      ],
      box: [
        'Pulse Buds (left and right)',
        'Wireless charging case',
        'Three sizes of silicone tips',
        'USB-C charging cable',
        'Quick-start guide'
      ],
      stock: 'In stock — ships in 1–2 business days'
    },
    {
      id: 'drift-mini',
      name: 'Drift Mini',
      category: 'audio',
      categoryLabel: 'Audio',
      price: 59,
      badge: null,
      rating: 4.6,
      reviews: 61,
      tagline: 'Room-filling sound, pocket-sized.',
      shortDescription:
        'A go-anywhere Bluetooth speaker wrapped in recycled fabric, with 14 hours of battery and IP67 protection.',
      description:
        'Drift Mini is the speaker that lives by the kitchen sink, travels in a tote and survives the odd drop in the garden. A single upward-firing driver and passive bass radiator push sound further than the 480-gram body suggests. Pair two for stereo, and forget about charging for most of the week.',
      image: 'images/drift-mini.webp',
      imageAlt:
        'Illustration of the Drift Mini portable speaker wrapped in ember-orange fabric with a woven loop.',
      featured: false,
      highlights: [
        '14-hour battery with USB-C fast charge',
        'IP67 dust- and waterproof rating',
        'Recycled fabric wrap in ember orange',
        'Stereo pairing with a second Drift Mini'
      ],
      specs: [
        ['Output', '12 W'],
        ['Battery', '14 hours'],
        ['Water resistance', 'IP67'],
        ['Connectivity', 'Bluetooth 5.2, 30 m range'],
        ['Charging', 'USB-C'],
        ['Weight', '480 g']
      ],
      box: [
        'Drift Mini speaker',
        'Woven carry loop (attached)',
        'USB-C charging cable',
        'Quick-start guide'
      ],
      stock: 'In stock — ships in 1–2 business days'
    },
    {
      id: 'signal-65',
      name: 'Signal 65',
      category: 'desk',
      categoryLabel: 'Desk',
      price: 129,
      badge: 'Staff pick',
      rating: 4.8,
      reviews: 132,
      tagline: 'A keyboard that makes typing feel like a ritual.',
      shortDescription:
        'A gasket-mounted 65% mechanical keyboard with hot-swappable switches and tri-mode wireless.',
      description:
        'Signal 65 trims the number pad, not the feel. A gasket-mounted plate and two layers of poron foam turn every keypress into a soft, low-pitched thock. Hot-swap sockets let you change switches without a soldering iron, and the 4,000 mAh battery keeps you working for weeks between charges. It arrives assembled, tuned and ready to pair with three devices.',
      image: 'images/signal-65.webp',
      imageAlt:
        'Illustration of the Signal 65 mechanical keyboard with cream and charcoal keycaps and one orange accent key.',
      featured: true,
      highlights: [
        'Gasket-mounted 65% layout with 68 keys',
        'Hot-swappable tactile switches — no soldering',
        'USB-C, Bluetooth 5.1 and 2.4 GHz dongle',
        'Up to 90 hours of battery life with backlight off'
      ],
      specs: [
        ['Layout', '65% (68 keys), ANSI'],
        ['Switches', 'Tactile brown, hot-swappable 3/5-pin'],
        ['Keycaps', 'Double-shot PBT, cream and charcoal'],
        ['Connection', 'USB-C, Bluetooth 5.1, 2.4 GHz'],
        ['Battery', '4,000 mAh, up to 90 hours'],
        ['Weight', '820 g']
      ],
      box: [
        'Signal 65 keyboard',
        'Braided USB-C cable',
        '2.4 GHz USB receiver',
        'Keycap and switch puller',
        'Quick-start guide'
      ],
      stock: 'In stock — ships in 1–2 business days'
    },
    {
      id: 'orbit-mouse',
      name: 'Orbit Mouse',
      category: 'desk',
      categoryLabel: 'Desk',
      price: 69,
      badge: null,
      rating: 4.6,
      reviews: 74,
      tagline: 'Glide through the whole workday.',
      shortDescription:
        'A featherweight wireless mouse with silent switches, a precise optical sensor and a 70-hour battery.',
      description:
        'At 62 grams, Orbit feels like it is not there — until you notice how little effort everything takes. The sculpted shell supports a relaxed claw or palm grip, while silent switches keep shared desks peaceful. Switch between 800 and 8,000 DPI on the fly, pair with up to three devices, and top up over USB-C when you finally remember to.',
      image: 'images/orbit-mouse.webp',
      imageAlt:
        'Illustration of the Orbit wireless mouse in charcoal with an orange scroll wheel.',
      featured: false,
      highlights: [
        '62 g featherweight shell',
        'Silent main switches rated for 10 million clicks',
        'Adjustable 800–8,000 DPI optical sensor',
        '70-hour battery with USB-C charging'
      ],
      specs: [
        ['Sensor', 'Optical, 800–8,000 DPI'],
        ['Connection', '2.4 GHz receiver + Bluetooth 5.2'],
        ['Battery', '70 hours (USB-C charging)'],
        ['Buttons', '6, with two programmable side buttons'],
        ['Weight', '62 g'],
        ['Finish', 'Recycled charcoal polymer']
      ],
      box: [
        'Orbit Mouse',
        '2.4 GHz USB receiver',
        'USB-C charging cable',
        'Quick-start guide'
      ],
      stock: 'In stock — ships in 1–2 business days'
    },
    {
      id: 'lumen-bar',
      name: 'Lumen Bar',
      category: 'desk',
      categoryLabel: 'Desk',
      price: 74,
      badge: null,
      rating: 4.5,
      reviews: 48,
      tagline: 'Light where you need it. Glare where you do not.',
      shortDescription:
        'A monitor light bar with an asymmetrical optic, three colour temperatures and stepless dimming.',
      description:
        'Lumen Bar lights your keyboard, notebook and coffee — not your screen. Its asymmetrical reflector throws a wide, even wash of light forward and down, cutting eye strain in dim rooms without washing out contrast. Twist the puck to dim from 5% to 100%, tap to move from warm 2700K to crisp 6500K, and keep your desk cable-free with the included USB-C adapter.',
      image: 'images/lumen-bar.webp',
      imageAlt:
        'Illustration of the Lumen Bar monitor light glowing in warm orange above a slim monitor.',
      featured: false,
      highlights: [
        'Asymmetrical optic with zero screen glare',
        '2700K, 4000K and 6500K colour temperatures',
        'Stepless dimming from 5% to 100%',
        'Fits monitors up to 2.4 in / 60 mm thick'
      ],
      specs: [
        ['Light source', 'Dual-row LED, Ra95'],
        ['Colour temperature', '2700K / 4000K / 6500K'],
        ['Brightness', '500 lux at 45 cm'],
        ['Power', 'USB-C, 5 V / 2 A'],
        ['Length', '45 cm'],
        ['Material', 'Anodised aluminium alloy']
      ],
      box: [
        'Lumen Bar light',
        'Monitor mount with silicone pad',
        'USB-C power cable (1.5 m)',
        'USB-C wall adapter',
        'Quick-start guide'
      ],
      stock: 'In stock — ships in 1–2 business days'
    },
    {
      id: 'frame-webcam',
      name: 'Frame 4K',
      category: 'desk',
      categoryLabel: 'Desk',
      price: 99,
      badge: null,
      rating: 4.4,
      reviews: 39,
      tagline: 'Look sharp on every call.',
      shortDescription:
        'A 4K webcam with auto-framing, dual noise-cancelling mics and a physical privacy shutter.',
      description:
        'Most laptops make you look like you are calling from a cave. Frame fixes that with a 4K Sony sensor, f/2.0 glass and automatic exposure that handles everything from bright windows to late-night desk lamps. AI framing keeps you centred as you lean or stand, while dual beam-forming mics strip out keyboard clatter. Slide the shutter closed when the meeting finally ends.',
      image: 'images/frame-webcam.webp',
      imageAlt:
        'Illustration of the Frame 4K webcam in charcoal with an orange lens ring and privacy shutter.',
      featured: false,
      highlights: [
        '4K at 30 fps, 1080p at 60 fps',
        'AI auto-framing with three field-of-view presets',
        'Dual noise-cancelling microphones',
        'Physical privacy shutter and status light'
      ],
      specs: [
        ['Resolution', '4K30 / 1080p60'],
        ['Sensor', '1/2.8 in Sony CMOS'],
        ['Lens', 'f/2.0, 90° field of view'],
        ['Microphones', 'Dual beam-forming, 3 m pickup'],
        ['Connection', 'USB-C (USB 3.0)'],
        ['Mount', 'Clip and 1/4 in tripod thread']
      ],
      box: [
        'Frame 4K webcam',
        'Monitor clip',
        'USB-C to USB-A cable (1.8 m)',
        'Privacy shutter (pre-installed)',
        'Quick-start guide'
      ],
      stock: 'In stock — ships in 1–2 business days'
    },
    {
      id: 'flux-100',
      name: 'Flux 100',
      category: 'power',
      categoryLabel: 'Power',
      price: 49,
      badge: 'Top rated',
      rating: 4.8,
      reviews: 156,
      tagline: 'Three ports. One tiny brick.',
      shortDescription:
        'A 100 W GaN wall charger with two USB-C ports and one USB-A port, sized to disappear in a bag.',
      description:
        'Flux 100 replaces the tangle of bricks in your bag with one 184-gram square. Gallium nitride keeps it cool and compact while delivering up to 100 W to a laptop, 65 W to a tablet and 22.5 W to a phone — and it redistributes power automatically as devices join or finish charging. The prongs fold flat, and a subtle LED shows when it is plugged in.',
      image: 'images/flux-100.webp',
      imageAlt:
        'Illustration of the Flux 100 GaN wall charger in off-white with two USB-C ports and one USB-A port.',
      featured: true,
      highlights: [
        '100 W total output from GaN semiconductors',
        'Two USB-C ports (100 W max) plus one USB-A',
        'Folding prongs for travel',
        'Over-current, over-voltage and thermal protection'
      ],
      specs: [
        ['Total output', '100 W max'],
        ['USB-C 1', 'Up to 100 W (PD 3.0 / PPS)'],
        ['USB-C 2', 'Up to 65 W (PD 3.0)'],
        ['USB-A', 'Up to 22.5 W'],
        ['Input', '100–240 V, 50/60 Hz'],
        ['Size', '58 × 58 × 32 mm'],
        ['Weight', '184 g']
      ],
      box: [
        'Flux 100 GaN charger',
        'Foldable US plug',
        'Quick-start guide'
      ],
      stock: 'In stock — ships in 1–2 business days'
    },
    {
      id: 'loop-mag',
      name: 'Loop Mag',
      category: 'power',
      categoryLabel: 'Power',
      price: 39,
      badge: null,
      rating: 4.5,
      reviews: 52,
      tagline: 'A safety net that snaps to the back of your phone.',
      shortDescription:
        'A slim 10,000 mAh magnetic power bank with wireless charging, 20 W USB-C and a fold-out stand.',
      description:
        'Loop Mag is the power bank you actually bring. It snaps to compatible phones with a strong magnet ring, charges wirelessly at 7.5 W, and doubles as a handy stand for video calls or episodes on the train. Need speed? Plug in with USB-C for 20 W PD. A ring of four LEDs tells you how much is left, so you are never guessing.',
      image: 'images/loop-mag.webp',
      imageAlt:
        'Illustration of the Loop Mag power bank in charcoal with an orange magnetic ring and fold-out stand.',
      featured: false,
      highlights: [
        '10,000 mAh — about two phone charges',
        'Magnetic wireless charging at 7.5 W',
        '20 W USB-C Power Delivery output',
        'Fold-out kickstand and pass-through charging'
      ],
      specs: [
        ['Capacity', '10,000 mAh / 38.5 Wh'],
        ['Wireless output', '7.5 W, magnetic alignment'],
        ['USB-C output', '20 W PD'],
        ['USB-C input', '18 W'],
        ['Weight', '198 g'],
        ['Safety', 'Foreign-object and temperature detection']
      ],
      box: [
        'Loop Mag power bank',
        'USB-C to USB-C cable (0.5 m)',
        'Quick-start guide'
      ],
      stock: 'In stock — ships in 1–2 business days'
    },
    {
      id: 'tempo-watch',
      name: 'Tempo Watch',
      category: 'wearables',
      categoryLabel: 'Wearables',
      price: 149,
      badge: null,
      rating: 4.7,
      reviews: 97,
      tagline: 'Time, without the noise.',
      shortDescription:
        'A focused everyday smartwatch with a bright AMOLED display, built-in GPS and seven-day battery.',
      description:
        'Tempo does the useful things and skips the noise. A bright 1.32-inch AMOLED display stays readable in direct sun, while the health engine tracks heart rate, sleep, blood oxygen and stress around the clock. Built-in GPS maps your run without your phone, and a week of battery means you can wear it to bed without a charging ritual. Swap the ember strap for any 22 mm band in seconds.',
      image: 'images/tempo-watch.webp',
      imageAlt:
        'Illustration of the Tempo Watch with a round charcoal case, blank dark dial and ember-orange strap.',
      featured: false,
      highlights: [
        'Seven-day battery, 10 days in saver mode',
        'Built-in GPS with 18 sport modes',
        'Heart rate, SpO2, sleep and stress tracking',
        '5 ATM water resistance — swim-ready'
      ],
      specs: [
        ['Display', '1.32 in AMOLED, 466 × 466'],
        ['Battery', '7 days typical / 10 days saver'],
        ['Sensors', 'Heart rate, SpO2, accelerometer, gyroscope'],
        ['Positioning', 'GPS, GLONASS, Galileo'],
        ['Water resistance', '5 ATM'],
        ['Strap', '22 mm quick-release silicone'],
        ['Weight', '38 g without strap']
      ],
      box: [
        'Tempo Watch',
        'Ember orange silicone strap',
        'Magnetic charging puck',
        'Quick-start guide'
      ],
      stock: 'In stock — ships in 1–2 business days'
    }
  ];
})();
