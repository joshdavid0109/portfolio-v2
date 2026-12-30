import React from 'react';

const c = { accent: 'var(--accent)', deep: 'var(--deep)', mid: 'var(--mid)', pale: 'var(--pale)', pop: 'var(--pop)', white: '#fff' };

/** Two people talking over a notepad. */
const Listen = () => (
    <>
        <rect width="480" height="340" fill={c.pop} />
        <path d="M0 270h480v70H0Z" fill={c.deep} />
        <path d="M150 74h196a10 10 0 0 1 10 10v206H140V84a10 10 0 0 1 10-10Z" fill={c.deep} opacity=".18" transform="translate(12 10)" />
        <rect x="140" y="72" width="216" height="218" rx="10" fill={c.white} />
        <rect x="140" y="72" width="216" height="34" rx="10" fill={c.accent} />
        <g fill={c.deep}>{[172, 210, 248, 286, 324].map((x) => <rect key={x} x={x - 4} y="60" width="8" height="28" rx="4" />)}</g>
        {[138, 176, 214].map((y, i) => (
            <g key={y}>
                <rect x="164" y={y} width="22" height="22" rx="5" fill={i < 2 ? c.accent : c.pale} />
                {i < 2 && <path d={`m169 ${y + 11} 5 5 8-9`} fill="none" stroke={c.white} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />}
                <rect x="200" y={y + 6} width={[118, 92, 106][i]} height="10" rx="5" fill={c.pale} />
            </g>
        ))}
        <path d="M42 40h96a24 24 0 0 1 24 24v30a24 24 0 0 1-24 24H84l-30 26v-26H42a24 24 0 0 1-24-24V64a24 24 0 0 1 24-24Z" fill={c.accent} />
        <g fill={c.white}><circle cx="62" cy="79" r="8" /><circle cx="90" cy="79" r="8" /><circle cx="118" cy="79" r="8" /></g>
        <path d="M350 152h74a24 24 0 0 1 24 24v26a24 24 0 0 1-24 24h-6v26l-30-26h-38a24 24 0 0 1-24-24v-26a24 24 0 0 1 24-24Z" fill={c.white} />
        <rect x="346" y="174" width="82" height="9" rx="4.5" fill={c.mid} /><rect x="346" y="194" width="54" height="9" rx="4.5" fill={c.mid} />
        <g transform="rotate(34 396 286)"><rect x="330" y="278" width="120" height="16" rx="3" fill={c.mid} /><path d="M330 278v16l-24-8Z" fill={c.pale} /><path d="M314 283v6l-8-3Z" fill={c.deep} /></g>
    </>
);

/** A website being put together from pieces. */
const Build = () => (
    <>
        <rect width="480" height="340" fill={c.accent} />
        <circle cx="404" cy="66" r="92" fill={c.mid} opacity=".5" />
        <rect x="82" y="76" width="280" height="222" rx="12" fill={c.deep} opacity=".4" />
        <rect x="70" y="62" width="280" height="222" rx="12" fill={c.white} />
        <path d="M70 90V74a12 12 0 0 1 12-12h256a12 12 0 0 1 12 12v16Z" fill={c.deep} />
        <g fill={c.pop}><circle cx="88" cy="76" r="4" /><circle cx="102" cy="76" r="4" /><circle cx="116" cy="76" r="4" /></g>
        <rect x="90" y="110" width="112" height="20" rx="4" fill={c.deep} /><rect x="90" y="138" width="86" height="9" rx="4" fill={c.mid} opacity=".6" />
        <rect x="90" y="158" width="58" height="22" rx="5" fill={c.accent} />
        <rect x="222" y="110" width="108" height="78" rx="6" fill="none" stroke={c.mid} strokeWidth="3" strokeDasharray="8 7" />
        <rect x="90" y="206" width="72" height="58" rx="6" fill={c.pale} /><rect x="174" y="206" width="72" height="58" rx="6" fill={c.pale} />
        <rect x="258" y="206" width="72" height="58" rx="6" fill={c.pale} />
        <circle cx="126" cy="235" r="14" fill={c.mid} /><path d="M196 248l14-24 14 24Z" fill={c.accent} /><rect x="282" y="223" width="24" height="24" rx="4" fill={c.pop} />
        <g transform="rotate(9 330 150)">
            <rect x="262" y="118" width="122" height="88" rx="8" fill={c.deep} opacity=".35" />
            <rect x="254" y="106" width="122" height="88" rx="8" fill={c.pop} />
            <circle cx="346" cy="130" r="12" fill={c.white} /><path d="M254 180l34-36 26 26 18-16 44 40h-114a8 8 0 0 1-8-8Z" fill={c.accent} />
        </g>
        <path d="M356 186l52 44-23 3 14 28-14 7-14-28-15 17Z" fill={c.white} stroke={c.deep} strokeWidth="6" strokeLinejoin="round" />
    </>
);

/** The finished site, growing like a plant that someone waters. */
const Care = () => (
    <>
        <rect width="480" height="340" fill={c.pale} />
        <path d="M0 270h480v70H0Z" fill={c.mid} />
        <g fill="none" stroke={c.deep} strokeWidth="7" strokeLinecap="round"><path d="M176 224c0-60 0-104 2-150" /><path d="M176 190c-18-26-40-34-62-36M177 156c18-26 38-36 62-40M177 118c-14-20-30-26-46-28" /></g>
        <g fill={c.accent}>
            <path d="M118 156c-40 8-66-10-76-40 38-6 66 8 76 40Z" /><path d="M234 118c-2-36 22-58 58-62 0 38-22 60-58 62Z" /><path d="M134 92c-34 0-52-18-56-46 34 0 54 18 56 46Z" />
        </g>
        <path d="M178 78c-26-18-28-46 0-68 28 22 26 50 0 68Z" fill={c.pop} />
        <ellipse cx="180" cy="300" rx="92" ry="10" fill={c.deep} opacity=".25" />
        <path d="M112 214h130l-14 84h-102Z" fill={c.deep} /><rect x="102" y="200" width="150" height="26" rx="6" fill={c.accent} />
        <g transform="rotate(-24 372 150)">
            <path d="M316 110h108l10 96H306Z" fill={c.accent} /><path d="M378 110h46l10 96h-56Z" fill={c.deep} opacity=".22" />
            <path d="M424 126c44-6 50 62 6 60" fill="none" stroke={c.deep} strokeWidth="10" /><path d="M312 178l-66-52" stroke={c.accent} strokeWidth="16" /><path d="M226 122l34-30 8 9-34 32Z" fill={c.deep} />
            <rect x="308" y="98" width="124" height="16" rx="6" fill={c.deep} />
        </g>
        <g fill={c.mid}><path d="M262 196c-8 12-8 20 0 20s8-8 0-20ZM240 160c-6 9-6 15 0 15s6-6 0-15ZM284 232c-7 10-7 17 0 17s7-7 0-17Z" /></g>
    </>
);

const steps = [
    {
        title: 'First, I learn your business',
        picture: Listen,
        text: 'We talk about how you work, who your customers are and what the site has to do. You don\u2019t need to know the technical words.',
        proof: 'I spent six months as a business analyst at Pop AI Technologies, mapping how companies run and finding what to automate.',
    },
    {
        title: 'Then I build it',
        picture: Build,
        text: 'The website, the phone app and the screens your staff use behind them, all from one person you can message directly.',
        proof: 'D\u2019Xplorer has all three: a booking site, a phone app and an admin panel.',
    },
    {
        title: 'Then I look after it',
        picture: Care,
        text: 'A business changes, and its website should too. Fixes, updates and new features carry on after launch.',
        proof: 'That is my day job now: I maintain and extend a CRM for a company in Australia.',
    },
];

const Approach: React.FC<{ onHire: () => void }> = ({ onHire }) => (
    <section className="wrap" id="approach">
        <h2>How we&rsquo;d work together</h2>
        <ol className="steps">
            {steps.map(({ title, picture: Picture, text, proof }) => (
                <li key={title}>
                    <svg viewBox="0 0 480 340" aria-hidden="true"><Picture /></svg>
                    <h3>{title}</h3>
                    <p>{text}</p>
                    <p className="proof">{proof}</p>
                </li>
            ))}
        </ol>
        <p className="aside">Want the technical side? <button className="link" onClick={onHire}>See the version for employers</button></p>
    </section>
);

export default Approach;
