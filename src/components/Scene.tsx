import React from 'react';
import { BusinessId } from '../data/builder';

/** The picture in the preview. Colours come from the page's palette, so it recolours with it. */
const c = { accent: 'var(--accent)', deep: 'var(--deep)', mid: 'var(--mid)', pale: 'var(--pale)', pop: 'var(--pop)', white: '#fff' };

const Food = () => (
    <>
        <circle cx="262" cy="276" r="172" fill={c.deep} opacity=".35" />
        <circle cx="248" cy="256" r="172" fill={c.pale} />
        <circle cx="248" cy="256" r="136" fill="none" stroke={c.mid} strokeWidth="2" opacity=".5" />
        <g transform="rotate(-32 248 256)">
            <rect x="336" y="232" width="86" height="48" rx="24" fill={c.white} />
            <rect x="352" y="246" width="50" height="20" rx="10" fill={c.pale} />
        </g>
        <circle cx="254" cy="264" r="112" fill={c.mid} opacity=".45" />
        <circle cx="248" cy="256" r="112" fill={c.white} />
        <circle cx="248" cy="256" r="96" fill={c.deep} />
        <g fill={c.pale}>
            <path d="M248 330C188 292 172 246 206 238c22-5 38 10 42 26 4-16 20-31 42-26 34 8 18 54-42 92Z" />
            <path d="M248 252c-34-20-44-46-24-52 12-3 21 5 24 14 3-9 12-17 24-14 20 6 10 32-24 52Z" />
        </g>
        <path d="M248 322v-52" stroke={c.deep} strokeWidth="4" strokeLinecap="round" />
        <circle cx="82" cy="104" r="66" fill={c.deep} opacity=".35" />
        <circle cx="74" cy="94" r="66" fill={c.pop} />
        <g fill={c.deep}>
            <circle cx="52" cy="70" r="9" /><circle cx="94" cy="62" r="7" /><circle cx="84" cy="102" r="10" /><circle cx="48" cy="118" r="7" /><circle cx="108" cy="122" r="8" />
        </g>
        <g transform="rotate(38 70 400)">
            <rect x="62" y="330" width="14" height="150" rx="7" fill={c.mid} />
            <ellipse cx="69" cy="318" rx="24" ry="34" fill={c.mid} />
            <ellipse cx="69" cy="318" rx="14" ry="23" fill={c.pale} opacity=".6" />
        </g>
    </>
);

const Shop = () => (
    <>
        <circle cx="318" cy="168" r="132" fill={c.mid} />
        <path d="M318 36a132 132 0 0 1 0 264Z" fill={c.white} opacity=".16" />
        <rect y="372" width="480" height="108" fill={c.deep} />
        <ellipse cx="196" cy="392" rx="120" ry="12" fill="#000" opacity=".25" />
        <ellipse cx="368" cy="392" rx="96" ry="10" fill="#000" opacity=".25" />
        <g fill="none" stroke={c.deep} strokeWidth="5" strokeLinecap="round">
            <path d="M158 196C150 130 116 96 84 70" /><path d="M162 196c0-70 14-118 44-152" /><path d="M160 196c-14-44-44-66-82-74" />
        </g>
        <g fill={c.pop}>
            <circle cx="84" cy="70" r="17" /><circle cx="206" cy="44" r="19" /><circle cx="78" cy="122" r="14" /><circle cx="122" cy="106" r="11" /><circle cx="180" cy="104" r="13" /><circle cx="128" cy="148" r="9" />
        </g>
        <path d="M132 190h58v36c46 22 66 58 58 100-5 28-20 46-42 58h-90c-22-12-37-30-42-58-8-42 12-78 58-100Z" fill={c.pale} />
        <path d="M168 190h22v36c46 22 66 58 58 100-5 28-20 46-42 58h-30c34-60 30-120-8-158Z" fill={c.mid} opacity=".55" />
        <path d="M284 306h172c0 44-22 68-48 78h-76c-26-10-48-34-48-78Z" fill={c.pop} />
        <path d="M402 306h54c0 44-22 68-48 78h-30c20-20 26-48 24-78Z" fill={c.deep} opacity=".22" />
        <ellipse cx="370" cy="306" rx="86" ry="13" fill={c.white} opacity=".55" />
    </>
);

const Travel = () => (
    <>
        <defs>
            <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor={c.accent} /><stop offset=".75" stopColor={c.mid} />
            </linearGradient>
        </defs>
        <rect width="480" height="480" fill="url(#sky)" />
        <circle cx="318" cy="150" r="66" fill={c.pop} />
        <path d="M0 268c52-28 76-62 112-62 40 0 58 44 98 44 46 0 66-74 118-74 50 0 78 62 152 84v220H0Z" fill={c.pale} opacity=".55" />
        <path d="M0 330c44-10 74-56 122-56 58 0 78 50 132 46 58-4 84-52 134-48 36 3 58 26 92 34v174H0Z" fill={c.accent} />
        <path d="M0 340c70 16 128-14 206 2s160 24 274-6v36c-110 26-196 18-272 4S70 384 0 368Z" fill={c.pale} opacity=".28" />
        <path d="M0 402c70-34 140-40 214-18 90 26 170 22 266-18v114H0Z" fill={c.deep} />
        {[[52, 420, 1.15], [112, 440, 0.8], [392, 424, 1.3], [446, 440, 0.9], [336, 446, 0.72]].map(([x, y, s]) => (
            <g key={x} transform={`translate(${x} ${y}) scale(${s})`} fill={c.deep}>
                <path d="M0-150c10 22 20 36 30 46-6 2-10 2-14 1 8 18 18 32 30 44-8 3-15 3-20 1 8 18 20 34 34 46-34 14-86 14-120 0 14-12 26-28 34-46-5 2-12 2-20-1 12-12 22-26 30-44-4 1-8 1-14-1 10-10 20-24 30-46Z" />
                <rect x="-5" y="-16" width="10" height="40" />
            </g>
        ))}
    </>
);

const petals = (n: number, rx: number, ry: number, d: number, fill: string, turn = 0) =>
    Array.from({ length: n }, (_, i) => <ellipse key={i} cx="0" cy={-d} rx={rx} ry={ry} fill={fill} transform={`rotate(${turn + (360 / n) * i})`} />);

const Health = () => (
    <>
        <g fill={c.deep}>
            <path d="M-20 500C10 380 90 330 190 320c0 100-70 180-210 180Z" />
            <path d="M500 520C470 400 400 350 300 336c-4 96 70 184 200 184Z" />
        </g>
        <path d="M-20 500C40 420 110 360 190 320M500 520C440 430 380 380 300 336" stroke={c.mid} strokeWidth="3" fill="none" opacity=".5" />
        <g transform="translate(404 74)">
            {petals(7, 32, 52, 56, c.pop)}
            <circle r="26" fill={c.deep} />
        </g>
        <g transform="translate(222 246)">
            <g transform="translate(10 14)" opacity=".3">{petals(9, 44, 78, 98, c.deep)}</g>
            {petals(9, 44, 78, 98, c.pale)}
            {petals(9, 26, 54, 72, c.mid, 20)}
            <circle r="42" fill={c.pop} />
            <circle r="24" fill={c.deep} opacity=".18" />
        </g>
        <circle cx="54" cy="70" r="20" fill={c.mid} /><circle cx="98" cy="38" r="10" fill={c.pale} />
    </>
);

const Trades = () => (
    <>
        <circle cx="96" cy="110" r="52" fill={c.pop} />
        <path d="M0 350c80-40 150-48 240-30s170 8 240-22v182H0Z" fill={c.mid} />
        <rect x="334" y="96" width="42" height="90" fill={c.deep} />
        <path d="M104 214h284v206H104Z" fill={c.pale} />
        <path d="M296 214h92v206h-92Z" fill={c.mid} opacity=".3" />
        <path d="M246 74 432 226H60Z" fill={c.deep} />
        <path d="M246 74 432 226H296Z" fill="#000" opacity=".18" />
        <circle cx="246" cy="164" r="22" fill={c.pop} />
        <path d="M208 420V310a38 38 0 0 1 76 0v110Z" fill={c.accent} />
        <circle cx="270" cy="358" r="5" fill={c.pop} />
        {[132, 316].map((x) => (
            <g key={x}>
                <rect x={x} y="264" width="48" height="66" fill={c.white} />
                <path d={`M${x} 330v-34l48-32v66Z`} fill={c.pop} opacity=".55" />
                <path d={`M${x + 24} 264v66M${x} 297h48`} stroke={c.deep} strokeWidth="4" />
            </g>
        ))}
        <path d="M208 420h76l46 60H162Z" fill={c.pale} />
        <g fill={c.deep}><circle cx="70" cy="412" r="42" /><circle cx="112" cy="424" r="30" /><circle cx="418" cy="416" r="38" /><circle cx="378" cy="428" r="24" /></g>
        <rect y="452" width="162" height="28" fill={c.deep} /><rect x="330" y="444" width="150" height="36" fill={c.deep} />
    </>
);

const windows = (x: number, y: number, cols: number, rows: number, fill: string, lit: number) =>
    Array.from({ length: cols * rows }, (_, i) => (
        <rect key={i} x={x + (i % cols) * 30} y={y + Math.floor(i / cols) * 36} width="16" height="22" fill={i % lit === 2 ? c.pop : fill} />
    ));

const Office = () => (
    <>
        <circle cx="154" cy="150" r="78" fill={c.pop} />
        <path d="M0 262h64v-40h56v258H0Z" fill={c.mid} />
        <path d="M388 220h92v260h-92Z" fill={c.mid} />
        <path d="M94 210a68 68 0 0 1 136 0v270H94Z" fill={c.deep} />
        {windows(118, 222, 3, 7, c.accent, 5)}
        <path d="M218 90h140v390H218Z" fill={c.pale} />
        <path d="M316 90h42v390h-42Z" fill={c.mid} opacity=".45" />
        {windows(238, 114, 4, 9, c.accent, 7)}
        <path d="M334 296h106v184H334Z" fill={c.deep} />
        {windows(354, 316, 3, 4, c.mid, 4)}
        <rect y="448" width="480" height="32" fill={c.deep} />
        <g fill={c.deep}><circle cx="36" cy="430" r="34" /><circle cx="78" cy="440" r="22" /></g>
    </>
);

const scenes: Record<BusinessId, React.FC> = { food: Food, shop: Shop, travel: Travel, health: Health, trades: Trades, office: Office };

const Scene: React.FC<{ business: BusinessId }> = ({ business }) => {
    const Picture = scenes[business];
    return (
        <svg key={business} className="scene" viewBox="0 0 480 480" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <Picture />
        </svg>
    );
};

export default Scene;
