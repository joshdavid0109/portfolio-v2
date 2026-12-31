import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { businesses, FeatureId, features, Idea, ideaEmail, longestName, nameSize, palettes } from '../data/builder';
import { profile, projectName } from '../data/portfolio';
import MiniSite from './MiniSite';

interface Props {
    /** What the preview shows: the visitor's idea, or an example while they play. */
    idea: Idea;
    playing: boolean;
    onPlay: (play: boolean) => void;
    onChange: (idea: Idea) => void;
    onOpenProject: (id: string) => void;
}

const Builder: React.FC<Props> = ({ idea, playing, onPlay, onChange: change, onOpenProject }) => {
    const [copied, setCopied] = useState(false);
    const [fontLoads, setFontLoads] = useState(0);
    const business = businesses.find((b) => b.id === idea.business)!;
    const controls = useRef<HTMLDivElement>(null);
    const controlsTop = useRef<number | null>(null);

    // Touching anything while an example plays keeps its look, but never its made-up name.
    const onChange = (next: Idea) => {
        if (next.name === idea.name) controlsTop.current = controls.current?.getBoundingClientRect().top ?? null;
        change(playing && next.name === idea.name ? { ...next, name: '' } : next);
    };

    // On phones the preview sits above the controls and changes height with them. Scroll by the
    // same amount, so the thing that was just tapped stays under the thumb.
    useLayoutEffect(() => {
        if (controlsTop.current === null || !controls.current) return;
        const moved = controls.current.getBoundingClientRect().top - controlsTop.current;
        controlsTop.current = null;
        if (Math.abs(moved) > 1) window.scrollBy({ top: moved, behavior: 'instant' as ScrollBehavior });
    }, [idea]);

    const email = ideaEmail(playing ? { ...idea, name: '' } : idea);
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
        <section className="hero" id="top"><div className="wrap">
            <h1 className="headline" style={nameSize(idea.name) as React.CSSProperties}>
                Let&rsquo;s build<br />
                <span className={`name-field ${idea.name ? '' : 'empty'} ${playing ? 'playing' : ''}`}>
                    {/* This is the name people see. The box under it only catches the typing, so the name can wrap and is never cut. */}
                    <span key={fontLoads} className="name-text" aria-hidden="true">{idea.name || 'your business'}</span>
                    <textarea
                        id="business-name"
                        aria-label="Your business name"
                        placeholder="your business"
                        value={idea.name}
                        rows={1}
                        maxLength={longestName}
                        enterKeyHint="done"
                        autoComplete="organization"
                        spellCheck={false}
                        onFocus={() => { if (playing) change({ ...idea, name: '' }); }}
                        onChange={(e) => onChange({ ...idea, name: e.target.value.replace(/[\r\n]+/g, ' ') })}
                        onKeyDown={(e) => {
                            if (e.key !== 'Enter') return;
                            e.preventDefault();
                            e.currentTarget.blur();
                        }}
                    />
                </span>{' '}
                <span className="rest">a&nbsp;website.</span>
            </h1>
            <p className="lede">
                I&rsquo;m Josh, a web and app developer in the Philippines. Type your business name in the line above and watch your site take shape.
            </p>

            <div className="builder">
                <div className="controls" ref={controls}>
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
                <MiniSite idea={idea} business={business} playing={playing} onPlay={onPlay} />
            </div>
        </div></section>
    );
};

export default Builder;
