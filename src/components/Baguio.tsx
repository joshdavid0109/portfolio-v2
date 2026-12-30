import React, { useEffect, useState } from 'react';

const c = { accent: 'var(--accent)', deep: 'var(--deep)', mid: 'var(--mid)', pale: 'var(--pale)', pop: 'var(--pop)', white: '#fff' };
const DAY = 1440;
const wrap = (minutes: number) => ((minutes % DAY) + DAY) % DAY;
const clamp = (n: number) => Math.min(1, Math.max(0, n));

const clock = (minutes: number) => {
    const m = Math.round(wrap(minutes)) % DAY;
    const hour = Math.floor(m / 60);
    return `${hour % 12 || 12}:${String(m % 60).padStart(2, '0')} ${hour < 12 ? 'AM' : 'PM'}`;
};

/** x, ground line, size, wall, roof: the painted houses on Baguio's hills. */
const houses: [number, number, number, string, string][] = [
    [770, 372, 1, c.pale, c.accent], [818, 362, 1.15, c.pop, c.deep], [872, 366, 0.95, c.white, c.accent], [918, 352, 1.2, c.accent, c.deep],
    [976, 352, 1, c.pale, c.deep], [1024, 340, 1.15, c.white, c.accent], [1080, 344, 1, c.pop, c.deep], [1128, 332, 1.2, c.pale, c.accent],
    [1186, 336, 0.95, c.white, c.accent], [846, 412, 1.25, c.white, c.deep], [908, 404, 1.1, c.pale, c.accent], [964, 400, 1.3, c.accent, c.deep],
    [1030, 392, 1.15, c.pale, c.deep], [1090, 390, 1.25, c.pop, c.accent], [1152, 380, 1.1, c.white, c.deep], [1212, 378, 1.25, c.pale, c.accent],
];

const pines: [number, number, number][] = [[60, 440, 1.5], [132, 452, 1.1], [196, 448, 1.35], [262, 460, 0.85], [470, 462, 1.2], [532, 470, 0.8], [1330, 440, 1.5], [1400, 452, 1.15], [1268, 456, 0.95]];

/** Kept clear of the text, which reaches about 90 units into the picture on the left. */
const stars: [number, number][] = [
    [96, 172], [180, 130], [262, 196], [345, 112], [430, 158], [520, 120], [610, 184], [700, 108], [790, 150], [880, 104], [480, 214], [840, 196],
    [1040, 44], [1130, 118], [1215, 20], [1300, 76], [1385, 130], [1410, 10], [1075, -30], [1330, -46], [960, 60], [1190, 176],
];

const farHill = 'M0 330c90-30 150-96 250-96 92 0 128 70 216 66 104-4 140-128 262-128 112 0 150 96 262 100 130 4 190-104 300-92 70 8 110 40 150 60v280H0Z';

/** Baguio at the real local time. The slider shows what time it is there at any hour of the visitor's day. */
const Baguio: React.FC = () => {
    const [now, setNow] = useState(() => new Date());
    const [picked, setPicked] = useState<number | null>(null);

    useEffect(() => {
        const timer = setInterval(() => setNow(new Date()), 15000);
        return () => clearInterval(timer);
    }, []);

    // Baguio is UTC+8 all year.
    const gap = 480 + now.getTimezoneOffset();
    const yours = picked ?? now.getHours() * 60 + now.getMinutes();
    const here = wrap(yours + gap);
    const hour = here / 60;

    // The sky turns dark in one step (the stylesheet fades it), so the text on it is always easy to read.
    const night = hour < 5.5 || hour >= 18.5;
    const dusk = clamp(1 - Math.min(Math.abs(hour - 6.25), Math.abs(hour - 17.75)) / 1.4);
    const daytime = hour >= 6 && hour < 18;
    const along = daytime ? (hour - 6) / 12 : wrap(here - 1080) / 720;
    const narrow = window.innerWidth < 760;
    const x = 720 + (along - 0.5) * (narrow ? 440 : 1200);
    const y = 330 - Math.sin(along * Math.PI) * (narrow ? 185 : 235);

    const hours = Math.abs(gap) / 60;
    const difference = gap === 0 ? 'the same time as you' : `${hours} ${hours === 1 ? 'hour' : 'hours'} ${gap > 0 ? 'ahead of' : 'behind'} you`;

    return (
        <section className={`baguio ${night ? 'night' : ''}`} aria-label="The time in Baguio City">
            <svg viewBox="0 0 1440 520" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
                <defs>
                    <linearGradient id="dusk" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0" stopColor={c.mid} /><stop offset=".7" stopColor={c.pop} />
                    </linearGradient>
                    <linearGradient id="glow" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0" stopColor={c.mid} stopOpacity="0" /><stop offset="1" stopColor={c.pop} />
                    </linearGradient>
                </defs>
                <rect y="-900" width="1440" height="1420" fill={c.pale} />
                <g opacity={dusk}><rect y="-900" width="1440" height="901" fill={c.mid} /><rect width="1440" height="520" fill="url(#dusk)" /></g>
                <g className="dark-sky">
                    <rect y="-900" width="1440" height="1420" fill={c.deep} /><rect y="-900" width="1440" height="1420" opacity=".42" />
                    <rect y="120" width="1440" height="320" fill="url(#glow)" opacity={dusk} />
                </g>
                <g className="dark-sky" fill={c.white}>{stars.map(([sx, sy]) => <circle key={sx} cx={sx} cy={sy} r={sx % 4 ? 2 : 3} />)}</g>
                {daytime
                    ? <circle cx={x} cy={y} r="46" fill={dusk > 0.4 ? c.white : c.pop} />
                    : <path transform={`translate(${x} ${y})`} fill={c.pop} d="M10-37A38 38 0 1 0 37 12 31 31 0 1 1 10-37Z" />}
                <path d={farHill} fill={c.pale} />
                <path className="dark-sky" d={farHill} fill={c.deep} />
                <path d={farHill} fill={c.mid} opacity={0.55} />
                <path d="M0 400c120-16 190-86 320-80 120 6 170 76 300 70 160-8 220-66 380-84 170-18 300-30 440 24v190H0Z" fill={c.mid} />
                {houses.map(([hx, hy, s, wall, roof]) => (
                    <g key={hx} transform={`translate(${hx} ${hy}) scale(${s})`}>
                        <rect x="-20" y="-28" width="40" height="44" fill={wall} />
                        <path d="M-26-28 0-46 26-28Z" fill={roof} />
                        <g fill={night ? c.pop : c.deep} stroke={night ? c.deep : 'none'} strokeWidth=".8"><rect x="-13" y="-19" width="9" height="11" /><rect x="4" y="-19" width="9" height="11" /></g>
                    </g>
                ))}
                {pines.map(([px, py, s]) => (
                    <path key={px} transform={`translate(${px} ${py}) scale(${s})`} fill={c.deep} d="M0-150c10 22 20 36 30 46-6 2-10 2-14 1 8 18 18 32 30 44-8 3-15 3-20 1 8 18 20 34 34 46-18 7-37 11-55 11v40H-5V-1c-18 0-37-4-55-11 14-12 26-28 34-46-5 2-12 2-20-1 12-12 22-26 30-44-4 1-8 1-14-1 10-10 20-24 30-46Z" />
                ))}
                <path d="M0 452c160-40 300-34 470-14 200 24 340 28 520 2 170-24 320-22 450 6v80H0Z" fill={c.accent} />
            </svg>
            <div className="wrap baguio-text">
                <p>{picked === null ? <>It&rsquo;s {clock(here)} in Baguio City</> : <>{clock(yours)} for you is {clock(here)} for me</>}</p>
                <div className="slider">
                    <label htmlFor="your-time">{picked === null ? `That\u2019s ${difference}. Slide to find a time to talk.` : 'Your time of day'}</label>
                    <input
                        id="your-time"
                        type="range"
                        min={0}
                        max={DAY - 15}
                        step={15}
                        value={Math.round(yours / 15) * 15}
                        aria-valuetext={`${clock(yours)} for you is ${clock(here)} in Baguio City`}
                        onChange={(e) => setPicked(Number(e.target.value))}
                    />
                    {picked !== null && <button className="link" onClick={() => setPicked(null)}>Back to now</button>}
                </div>
            </div>
        </section>
    );
};

export default Baguio;
