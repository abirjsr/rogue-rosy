export type FlavorId = 'blood-orange' | 'blueberry' | 'strawberry';

export type PackSize = 'single' | 'three-pack';

export type SubscriptionCadence = 'monthly' | 'quarterly';

export interface FlavorProduct {
  id: FlavorId;
  shortName: string;
  fullName: string;
  spirit: string;
  abv: string;
  calories: string;
  fat: string;
  carbs: string;
  netWeight: string;
  singlePrice: number;
  threePackPrice: number;
  description: string;
  tastingNotes: string[];
  ingredients: string;
  pairings: string;
  flavorImage: string;
  heroImage: string;
  menuImage: string;
  accentColor: string;
}

export const FLAVORS: FlavorProduct[] = [
  {
    id: 'blood-orange',
    shortName: 'Blood Orange',
    fullName: 'Blood Orange & Marmalade Jam',
    spirit: 'Small-Batch Triple Sec',
    abv: '5% ABV',
    calories: '0 Calories',
    fat: '0g Fat',
    carbs: '0g Carbs',
    netWeight: '8 oz (227g)',
    singlePrice: 14,
    threePackPrice: 36,
    description:
      'Bright, sun-ripened Sicilian blood orange gently simmered with fine-cut citrus zest and finished with a spirited splash for bold brunch energy.',
    tastingNotes: ['Ruby Citrus', 'Candied Peel', 'Crisp Finish'],
    ingredients:
      'Organic blood oranges, filtered water, orange zest, fruit pectin, natural botanical sweetener, distilled citrus spirit (5% ABV). Gluten free.',
    pairings: 'Warm brioche, whipped ricotta toast, baked brie, or stirred into a sparkling spritz.',
    flavorImage: '/assets/flavor-orange.png',
    heroImage: '/assets/hero-jar-orange.png',
    menuImage: '/assets/menu-jar-orange.png',
    accentColor: '#f5c400',
  },
  {
    id: 'blueberry',
    shortName: 'Blueberry',
    fullName: 'Blueberry & Tequila Jam',
    spirit: '100% Agave Blanco Tequila',
    abv: '5% ABV',
    calories: '0 Calories',
    fat: '0g Fat',
    carbs: '0g Carbs',
    netWeight: '8 oz (227g)',
    singlePrice: 14,
    threePackPrice: 36,
    description:
      'Plump organic wild blueberries folded with crisp blanco tequila and a squeeze of fresh lime for a jam built to steal the spotlight on any cheeseboard.',
    tastingNotes: ['Wild Berry', 'Bright Lime', 'Smooth Agave'],
    ingredients:
      'Organic wild blueberries, filtered water, lime juice, fruit pectin, natural botanical sweetener, blanco agave tequila (5% ABV). Gluten free.',
    pairings: 'Aged manchego, buttermilk pancakes, salted sourdough, or shaken into a brunch margarita.',
    flavorImage: '/assets/flavor-blueberry.png',
    heroImage: '/assets/hero-jar-blueberry.png',
    menuImage: '/assets/menu-jar-blueberry.png',
    accentColor: '#48c6d8',
  },
  {
    id: 'strawberry',
    shortName: 'Strawberry',
    fullName: 'Strawberry & Lavender Gin Jam',
    spirit: 'Botanical Dry Gin',
    abv: '5% ABV',
    calories: '0 Calories',
    fat: '0g Fat',
    carbs: '0g Carbs',
    netWeight: '8 oz (227g)',
    singlePrice: 14,
    threePackPrice: 36,
    description:
      'Sweet heirloom strawberries steeped with fragrant culinary lavender and crisp botanical gin. Our original party jar that started it all.',
    tastingNotes: ['Juicy Strawberry', 'Soft Lavender', 'Juniper Lift'],
    ingredients:
      'Organic strawberries, filtered water, culinary lavender infusion, lemon juice, fruit pectin, natural botanical sweetener, botanical dry gin (5% ABV). Gluten free.',
    pairings: 'Flaky croissants, triple-cream brie, cream cheese bagels, or topped with prosecco.',
    flavorImage: '/assets/flavor-strawberry.png',
    heroImage: '/assets/hero-jar-strawberry.png',
    menuImage: '/assets/menu-jar-strawberry.png',
    accentColor: '#f7a6b3',
  },
];

export const NUTRITION_FACTS = [
  { label: '0 Calories', icon: '/assets/icon-calories.png', alt: 'Calories icon' },
  { label: '0g Fat', icon: '/assets/icon-fat.png', alt: 'Fat icon' },
  { label: '0g Carbs', icon: '/assets/icon-carbs.png', alt: 'Carbs icon' },
] as const;

export interface PressItem {
  id: string;
  publication: string;
  logo: string;
  cardClass: string;
  logoClass: string;
  shadowSide: 'right' | 'left';
  staggerUp: boolean;
  quote: string;
  articleHeadline: string;
  excerpt: string;
  issue: string;
}

export const PRESS_ITEMS: PressItem[] = [
  {
    id: 'people',
    publication: 'People',
    logo: '/assets/press-people.png',
    cardClass: 'press-card-1',
    logoClass: 'press-logo-1',
    shadowSide: 'right',
    staggerUp: false,
    quote: '"An amazing, all natural, organic jam for parties and events."',
    articleHeadline: 'The Boozy Fruit Jam Every Weekend Host Is Putting on Their Brunch Board',
    excerpt:
      'Rogue & Rosy takes classic pantry staples and flips them into a 5% ABV conversation starter — with zero sugar, gluten-free ingredients, and three punchy organic flavors that pair effortlessly with cheese and toast.',
    issue: 'Food & Entertaining Feature',
  },
  {
    id: 'cosmopolitan',
    publication: 'Cosmopolitan',
    logo: '/assets/press-cosmo.png',
    cardClass: 'press-card-2',
    logoClass: 'press-logo-2',
    shadowSide: 'left',
    staggerUp: true,
    quote: '"An amazing, all natural, organic jam for parties and events."',
    articleHeadline: 'Move Over, Mimosas: Alcohol-Infused Jam Is Officially Our New Hosting Essential',
    excerpt:
      'From Strawberry & Lavender Gin on warm croissants to Blueberry & Tequila swirled right into a cocktail glass, these vibrant jars bring instant party energy to any table.',
    issue: 'Cocktails & Bites Edit',
  },
  {
    id: 'buzzfeed',
    publication: 'BuzzFeed',
    logo: '/assets/press-buzzfeed.png',
    cardClass: 'press-card-3',
    logoClass: 'press-logo-3',
    shadowSide: 'right',
    staggerUp: false,
    quote: '"An amazing, all natural, organic jam for parties and events."',
    articleHeadline: 'We Tried All 3 Rogue & Rosy Boozy Jams and Honestly Could Not Pick a Favorite',
    excerpt:
      'Blood Orange & Marmalade won the toast test, Blueberry & Tequila crushed the charcuterie round, and Strawberry & Lavender Gin disappeared straight off the spoon.',
    issue: 'Tasty Pantry Picks',
  },
  {
    id: 'foodwine',
    publication: 'Food & Wine',
    logo: '/assets/press-foodwine.png',
    cardClass: 'press-card-4',
    logoClass: 'press-logo-4',
    shadowSide: 'left',
    staggerUp: true,
    quote: '"An amazing, all natural, organic jam for parties and events."',
    articleHeadline: 'Small-Batch, All Natural, and Spirited: Inside Rogue & Rosy’s Pantry Revolution',
    excerpt:
      'Founded by two jam lovers determined to reimagine the morning spread, Rogue & Rosy balances crisp botanicals and real organic fruit in three boldly packaged jars.',
    issue: 'New Makers Spotlight',
  },
];

export interface SubscriptionPlan {
  cadence: SubscriptionCadence;
  label: string;
  price: number;
  intervalLabel: string;
  savingsNote: string;
}

export const SUBSCRIPTION_PLANS: SubscriptionPlan[] = [
  {
    cadence: 'monthly',
    label: 'Monthly Box',
    price: 32,
    intervalLabel: '3 jars / month',
    savingsNote: 'Save 24% vs single jars',
  },
  {
    cadence: 'quarterly',
    label: 'Quarterly Box',
    price: 35,
    intervalLabel: '3 jars / 3 months',
    savingsNote: 'Save 17% vs single jars',
  },
];

export type InfoTopicId =
  | 'shipping'
  | 'faq'
  | 'privacy'
  | 'terms';

export interface InfoTopic {
  id: InfoTopicId;
  title: string;
  sections: { heading: string; body: string }[];
}

export const INFO_TOPICS: Record<InfoTopicId, InfoTopic> = {
  shipping: {
    id: 'shipping',
    title: 'Shipping & Returns',
    sections: [
      {
        heading: 'Processing & Delivery',
        body: 'Orders ship within 2 business days in protective, recyclable gift packaging. Standard delivery arrives in 3–5 business days across the contiguous US.',
      },
      {
        heading: 'Free Shipping',
        body: 'Enjoy complimentary standard shipping on all orders over $40 and on every active Monthly or Quarterly subscription box.',
      },
      {
        heading: 'Damaged Jars & Returns',
        body: 'If a jar arrives cracked or leaking, reach out via our Contact form within 14 days of delivery with your order number and we will send a free replacement right away.',
      },
    ],
  },
  faq: {
    id: 'faq',
    title: 'Frequently Asked Questions',
    sections: [
      {
        heading: 'How much alcohol is in each jar?',
        body: 'Every Rogue & Rosy flavor is crafted at 5% ABV using real distilled spirits paired with organic whole fruit.',
      },
      {
        heading: 'Are Rogue & Rosy jams gluten free and sugar free?',
        body: 'Yes! All three flavors are made with organic fruit, no added sugar, and 100% gluten-free ingredients — with 0 calories, 0g fat, and 0g carbs per serving.',
      },
      {
        heading: 'Can I pause or cancel my monthly box?',
        body: 'Anytime. You can swap flavors, skip a month, or cancel your subscription box with zero cancellation fees before your next billing date.',
      },
      {
        heading: 'How should I store my jam after opening?',
        body: 'Unopened jars keep in a cool pantry for up to 12 months. Once opened, refrigerate and enjoy within 6 weeks (though most jars never last the weekend).',
      },
    ],
  },
  privacy: {
    id: 'privacy',
    title: 'Privacy Policy',
    sections: [
      {
        heading: 'What We Collect',
        body: 'We collect only the details needed to fulfill your order or send newsletter updates you explicitly subscribe to, such as your name, email address, and shipping address.',
      },
      {
        heading: 'How We Use It',
        body: 'Your information is never sold to third parties. It is used strictly for order updates, customer support, and Rogue & Rosy releases when you opt in.',
      },
    ],
  },
  terms: {
    id: 'terms',
    title: 'Terms & Conditions',
    sections: [
      {
        heading: 'Age Requirement',
        body: 'Because Rogue & Rosy fruit jams are infused with alcohol (5% ABV), customers purchasing or receiving deliveries must be 21 years of age or older.',
      },
      {
        heading: 'Demo Storefront Notice',
        body: 'Orders and subscriptions placed here simulate the full Rogue & Rosy shopping experience locally in your browser. No real payment is charged.',
      },
    ],
  },
};

export const FREE_SHIPPING_THRESHOLD = 40;
