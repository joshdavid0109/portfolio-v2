/** Everything the "type your business name" preview can show. */

export interface Palette {
    name: string;
    accent: string;
    deep: string;
    mid: string;
    pale: string;
    pop: string;
}

export const palettes: Palette[] = [
    { name: 'Tomato', accent: '#d63c17', deep: '#7d1c0a', mid: '#f58a63', pale: '#ffeae0', pop: '#ffc24a' },
    { name: 'Marine', accent: '#1f4fd8', deep: '#10276f', mid: '#7ea1f7', pale: '#e6edff', pop: '#ffb48c' },
    { name: 'Pine', accent: '#14694d', deep: '#07382a', mid: '#68b394', pale: '#e2f3ea', pop: '#f9bd5a' },
    { name: 'Plum', accent: '#8b2a64', deep: '#480f33', mid: '#cf7eab', pale: '#fbe7f2', pop: '#ffa583' },
    { name: 'Ink', accent: '#24282e', deep: '#0c0e11', mid: '#8a929c', pale: '#eceef0', pop: '#f2c14e' },
];

export type BusinessId = 'food' | 'shop' | 'travel' | 'health' | 'trades' | 'office';

export interface Business {
    id: BusinessId;
    label: string;
    nav: string[];
    line: string;
    action: string;
    bookAction: string;
    products: { name: string; price: number }[];
    question: string;
    answer: string;
}

export const businesses: Business[] = [
    { id: 'food', label: 'Food and drink', nav: ['Menu', 'About', 'Find us'], line: 'Good coffee and fresh food, every morning.', action: 'See the menu', bookAction: 'Book a table', products: [{ name: 'House blend', price: 14 }, { name: 'Gift box', price: 32 }], question: 'Are you open on Sunday?', answer: 'Yes, from 8 to 3.' },
    { id: 'shop', label: 'Shop', nav: ['New', 'Home', 'Stockists'], line: 'Well-made things for your home.', action: 'Look around', bookAction: 'Book a viewing', products: [{ name: 'Clay vase', price: 48 }, { name: 'Oak bowl', price: 26 }], question: 'Do you ship to Cebu?', answer: 'We do. It takes 3 days.' },
    { id: 'travel', label: 'Travel', nav: ['Trips', 'Stories', 'Contact'], line: 'Small trips to beautiful places.', action: 'See the trips', bookAction: 'Book a trip', products: [{ name: 'Sunrise hike', price: 35 }, { name: 'Weekend stay', price: 120 }], question: 'What should I pack?', answer: 'A jacket and good shoes.' },
    { id: 'health', label: 'Health and beauty', nav: ['Treatments', 'Team', 'Visit'], line: 'Take an hour for yourself.', action: 'See treatments', bookAction: 'Book a visit', products: [{ name: 'Face oil', price: 22 }, { name: 'Gift card', price: 50 }], question: 'Can I move my visit?', answer: 'Of course. Which day?' },
    { id: 'trades', label: 'Home services', nav: ['Services', 'Areas', 'Contact'], line: 'Repairs done right the first time.', action: 'Get a quote', bookAction: 'Book a repair', products: [{ name: 'Tap repair', price: 40 }, { name: 'Full check', price: 75 }], question: 'Can you come today?', answer: 'Yes, at 2 this afternoon.' },
    { id: 'office', label: 'Professional', nav: ['Services', 'People', 'Contact'], line: 'Clear advice when it matters.', action: 'Talk to us', bookAction: 'Book a call', products: [{ name: 'First session', price: 60 }, { name: 'Yearly plan', price: 390 }], question: 'What do I bring?', answer: 'Last year\u2019s records.' },
];

export type FeatureId = 'book' | 'sell' | 'pay' | 'edit' | 'app' | 'ai';

/** `builtIn` is the project where the same feature was really built. */
export const features: { id: FeatureId; label: string; brief: string; builtIn: string }[] = [
    { id: 'book', label: 'Take bookings', brief: 'Take bookings', builtIn: 'dxplorer' },
    { id: 'sell', label: 'Sell products', brief: 'Sell products', builtIn: 'astoria-prime' },
    { id: 'pay', label: 'Accept payments', brief: 'Accept online payments', builtIn: 'dxplorer' },
    { id: 'edit', label: 'Let me edit it', brief: 'Let me edit the content myself', builtIn: 'blue-phoenix' },
    { id: 'app', label: 'Phone app', brief: 'Come with a phone app', builtIn: 'loan-management' },
    { id: 'ai', label: 'Use AI', brief: 'Use AI to save time or answer questions', builtIn: 'veteran-nexus' },
];

export interface Idea {
    name: string;
    business: BusinessId;
    features: FeatureId[];
    palette: number;
}

/** Names wrap, so this only stops someone pasting a whole paragraph. */
export const longestName = 80;

const longestWord = (name: string) => Math.max(...name.split(/\s+/).map((word) => word.length));

/** What the stylesheet needs to size a business name. Past 24 letters, a single word breaks instead of shrinking. */
export const nameSize = (name: string): Record<string, number> => ({
    '--letters': name.length,
    '--longest': Math.min(Math.max(longestWord(name), 6), 24),
    '--shrink': Math.min(1, Math.sqrt(30 / Math.max(name.length, 1))),
});

export const firstIdea: Idea = { name: '', business: 'food', features: ['book'], palette: 0 };

/** Examples that play in the preview until the visitor touches it. Names are made up. */
export const examples: Idea[] = [
    { name: 'Luna Café', business: 'food', features: ['book'], palette: 0 },
    { name: 'Hilaga Home', business: 'shop', features: ['sell', 'pay'], palette: 1 },
    { name: 'Pine Trails', business: 'travel', features: ['book', 'app'], palette: 2 },
    { name: 'Rosal Spa', business: 'health', features: ['book', 'ai'], palette: 3 },
];

export const ideaEmail = (idea: Idea): { subject: string; body: string } => {
    const name = idea.name.trim() || 'my business';
    const business = businesses.find((b) => b.id === idea.business)!;
    const wants = features.filter((f) => idea.features.includes(f.id));
    return {
        subject: `A website for ${name}`,
        body: [
            'Hi Josh,',
            '',
            `I'd like a website for ${name} (${business.label.toLowerCase()}).`,
            ...(wants.length ? ['', 'It should:', ...wants.map((f) => `- ${f.brief}`)] : []),
            '',
            `Colour I liked: ${palettes[idea.palette].name}`,
            '',
            'A bit more about the business:',
            '',
        ].join('\n'),
    };
};
