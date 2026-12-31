import profile from './profile.json';

/** Who the page is written for. Visitors switch it in the header; ?for=employers opens on "hire". */
export type Mode = 'client' | 'hire';

const image = (name: string): string => require(`../assets/work/${name}.webp`);

/**
 * The facts live in profile.json, which the chatbot function (api/chat.js) reads too.
 * This adds the plain-language version for business owners, and the images.
 */
const extras: Record<string, { name: string; kind: string; forClients: string; note?: string; phone?: string; images: string[] }> = {
    dxplorer: {
        name: "D'Xplorer Travel & Tours",
        kind: 'Travel booking website and app',
        forClients: 'Travellers browse tours, book and pay online, on the website or the phone app. Staff manage bookings, customers and content from one admin panel.',
        phone: 'phone-dx',
        images: ['dx-home', 'dx-tour', 'dx-app', 'dx-download'],
    },
    'astoria-prime': {
        name: 'Astoria Prime',
        kind: 'Online marketplace and auctions',
        forClients: 'People buy at a fixed price or bid live, and finish the sale online. Sellers, buyers and staff each get the screens they need.',
        images: ['ap-listing', 'ap-categories', 'ap-product', 'ap-bid'],
    },
    'loan-management': {
        name: 'Loan Management System',
        kind: 'Business system and phone app',
        forClients: 'Every loan, payment and balance in one place, with the calculations done automatically. Collectors record payments on their phones and the office sees them straight away.',
        phone: 'phone-lm',
        images: ['lm-dashboard', 'lm-app', 'lm-calculator', 'lm-schedule', 'lm-payments', 'lm-repayment'],
    },
    'veteran-nexus': {
        name: 'Veteran Nexus',
        kind: 'AI case management for a US client',
        forClients: 'Turns questionnaires and records into a first draft of a statement, with sources cited so staff can check every fact. Social Security numbers are hidden automatically.',
        note: 'Screenshots use sample data, with the text blurred for privacy.',
        phone: 'phone-vn',
        images: ['dashboard', 'studio', 'review', 'questions-dialog', 'profile', 'answers', 'documents', 'redacted', 'template', 'builder', 'mobile', 'report', 'users', 'activity', 'signin'].map((n) => `vn-${n}`),
    },
    'blue-phoenix': {
        name: 'Blue Phoenix',
        kind: 'Bar exam reviewer app',
        forClients: 'A study app for Android and iPhone, with its own content editor. The team updates the review material themselves, without calling a developer.',
        phone: 'phone-bp',
        images: ['bp-cms', 'bp-app', 'bp-reader'],
    },
    'roberta-sdg': {
        name: 'SDG Assessment Tool',
        kind: 'Machine learning for universities',
        forClients: "Upload a university's report and it shows which of the 17 UN Sustainable Development Goals the document supports, using a language model trained for the job.",
        images: ['sdg-home', 'sdg-upload', 'sdg-results'],
    },
};

export interface Project {
    id: string;
    name: string;
    kind: string;
    forClients: string;
    forEmployers: string;
    note?: string;
    tech: string[];
    liveUrl?: string;
    /** A single phone screen, shown in front of the first image. */
    phone?: string;
    images: string[];
}

const all: Project[] = profile.projects.map((p) => {
    const { images, ...extra } = extras[p.id];
    return {
        id: p.id,
        ...extra,
        forEmployers: p.desc.replace(' Screenshots show fictional data.', ''),
        tech: p.tech.split(/, (?![^(]*\))/),
        liveUrl: p.liveUrl,
        phone: extra.phone && image(extra.phone),
        images: images.map(image),
    };
});

const order: Record<Mode, string[]> = {
    client: ['dxplorer', 'astoria-prime', 'loan-management', 'veteran-nexus', 'blue-phoenix', 'roberta-sdg'],
    hire: ['veteran-nexus', 'dxplorer', 'astoria-prime', 'loan-management', 'blue-phoenix', 'roberta-sdg'],
};

export const projectsFor = (mode: Mode): Project[] => order[mode].map((id) => all.find((p) => p.id === id)!);
export const projectName = (id: string): string => extras[id].name;
export { profile };

/** Skills whose name on the page differs from how the work describes them. */
const wording: Record<string, RegExp> = {
    React: /\bReact\b(?! Native)/,
    'Tailwind CSS': /\bTailwind\b/,
    PWA: /\bPWA\b/,
    Dart: /\bFlutter\b/,
    SQL: /PostgreSQL queries/,
    LLMs: /\bLLM|OpenAI API/,
    'AWS (EC2, RDS, S3, SES)': /\bAWS\b/,
    CodePipeline: /CodePipeline/,
    Git: /\bGit\b(?!Hub)/,
};

/** Used in the project (checked in its code), but too detailed for its description. */
const alsoUsed: Record<string, string[]> = {
    'veteran-nexus': ['React', 'Drizzle ORM', 'Better Auth', 'OpenAPI/Swagger', 'Vercel AI SDK', 'pgvector', 'TanStack Query', 'Tailwind CSS', 'CloudFormation', 'Nginx', 'Vitest', 'Playwright'],
};

export interface Use {
    where: string;
    how: string;
    projectId?: string;
}

/** Every job and project that mentions a skill, so the page can show where it was used. */
export const usesOf = (skill: string): Use[] => {
    const pattern = wording[skill] ?? new RegExp(`(^|[^A-Za-z])${skill.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&')}(?![A-Za-z])`);
    const jobs = profile.experience
        .filter((job) => !job.company.startsWith('Veteran Nexus'))
        .flatMap((job) => {
            // The line that opens with the skill says the most about it.
            const [how] = job.details.filter((line) => pattern.test(line)).sort((a, b) => a.search(pattern) - b.search(pattern));
            return how ? [{ where: job.company, how }] : [];
        });
    const projects = projectsFor('hire')
        .filter((p) => pattern.test(p.tech.join(', ')) || pattern.test(p.forEmployers) || alsoUsed[p.id]?.includes(skill))
        .map((p) => ({ where: p.name, how: p.kind, projectId: p.id }));
    return [...jobs, ...projects];
};
