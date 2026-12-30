import React, { useEffect, useState } from 'react';
import { businesses, FeatureId, features, Idea, ideaEmail, palettes } from '../data/builder';
import { profile, projectName } from '../data/portfolio';
import MiniSite from './MiniSite';

interface Props {
    idea: Idea;
    onChange: (idea: Idea) => void;
    onOpenProject: (id: string) => void;
}

const Builder: React.FC<Props> = ({ idea, onChange, onOpenProject }) => {
    const [copied, setCopied] = useState(false);
    const [fontLoads, setFontLoads] = useState(0);
    const business = businesses.find((b) => b.id === idea.business)!;
    const email = ideaEmail(idea);
    const toggle = (id: FeatureId) =>
        onChange({ ...idea, features: idea.features.includes(id) ? idea.features.filter((f) => f !== id) : [...idea.features, id] });

    // Safari keeps the width it measured with the fallback font, which cut off the end of the
    // name. A new key makes it measure again once the real typeface has loaded.
    useEffect(() => {
        const measureAgain = () => setFontLoads((n) => n + 1);
        document.fonts?.ready.then(measureAgain);
        document.fonts?.addEventListener?.('loadingdone', measureAgain);
        return () => document.fonts?.removeEventListener?.('loadingdone', measureAgain);
    }, []);

    const copy = async () => {
        try {
            await navigator.clipboard.writeText(email.body);
            setCopied(true);
            setTimeout(() => setCopied(false), 2500);
        } catch {
            // Clipboard blocked: the email button still works.
        }
    };

    return (
        <section className="hero wrap" id="top">
            <h1 className="headline" style={{ '--length': Math.max(idea.name.length, 13) } as React.CSSProperties}>
                Let&rsquo;s build{' '}
                <span className={`name-field ${idea.name ? '' : 'empty'}`}>
                    <span key={fontLoads} className="name-width" aria-hidden="true">{idea.name || 'your business'}</span>
                    <input
                        id="business-name"
                        aria-label="Your business name"
                        placeholder="your business"
                        value={idea.name}
                        size={1}
                        maxLength={24}
                        autoComplete="organization"
                        spellCheck={false}
                        onChange={(e) => onChange({ ...idea, name: e.target.value })}
                        onKeyDown={(e) => { if (e.key === 'Enter') e.currentTarget.blur(); }}
                    />
                </span>{' '}
                a&nbsp;website.
            </h1>
            <p className="lede">
                I&rsquo;m Josh, a web and app developer in the Philippines. Type your business name in the line above and watch your site take shape.
            </p>

            <div className="builder">
                <div className="controls">
                    <fieldset>
                        <legend>What kind of business?</legend>
                        <div className="kinds">
                            {businesses.map((b) => (
                                <button key={b.id} aria-pressed={b.id === idea.business} onClick={() => onChange({ ...idea, business: b.id })}>{b.label}</button>
                            ))}
                        </div>
                    </fieldset>
                    <fieldset>
                        <legend>What should it do?</legend>
                        <ul className="features">
                            {features.map((f) => (
                                <li key={f.id}>
                                    <label>
                                        <input type="checkbox" checked={idea.features.includes(f.id)} onChange={() => toggle(f.id)} />
                                        {f.label}
                                    </label>
                                    <button onClick={() => onOpenProject(f.builtIn)} aria-label={`See this in ${projectName(f.builtIn)}`}>
                                        as in {projectName(f.builtIn).replace(' Travel & Tours', '').replace(' Management System', ' System')}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </fieldset>
                    <fieldset>
                        <legend>Pick a colour. This whole page follows.</legend>
                        <div className="swatches">
                            {palettes.map((p, i) => (
                                <button key={p.name} aria-label={p.name} title={p.name} aria-pressed={i === idea.palette} style={{ background: p.accent }} onClick={() => onChange({ ...idea, palette: i })} />
                            ))}
                        </div>
                    </fieldset>
                    <div className="send">
                        <a className="button" href={`mailto:${profile.contact.email}?subject=${encodeURIComponent(email.subject)}&body=${encodeURIComponent(email.body)}`}>Email me this idea</a>
                        <button className="link" onClick={copy}>{copied ? 'Copied' : 'Copy as text'}</button>
                    </div>
                </div>
                <MiniSite idea={idea} business={business} />
            </div>
        </section>
    );
};

export default Builder;
