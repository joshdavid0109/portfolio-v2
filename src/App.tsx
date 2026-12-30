import React, { useEffect, useMemo, useState } from 'react';
import Approach from './components/Approach';
import Background from './components/Background';
import Baguio from './components/Baguio';
import Builder from './components/Builder';
import Contact from './components/Contact';
import Hiring from './components/Hiring';
import Skills from './components/Skills';
import Work from './components/Work';
import { examples, firstIdea, Idea, palettes } from './data/builder';
import { Mode, projectsFor } from './data/portfolio';

const startMode = (): Mode => (new URLSearchParams(window.location.search).get('for') === 'employers' ? 'hire' : 'client');
const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Types the examples into the preview one by one, then hands it to the visitor. */
const useExamples = (allowed: boolean) => {
    const [playing, setPlaying] = useState(() => !calm());
    const [at, setAt] = useState({ example: 0, letters: 1 });
    const example = examples[at.example];
    const running = playing && allowed;

    useEffect(() => {
        if (!running) return;
        const typing = at.letters < example.name.length;
        const timer = setTimeout(() => {
            if (typing) setAt({ ...at, letters: at.letters + 1 });
            else if (at.example + 1 < examples.length) setAt({ example: at.example + 1, letters: 1 });
            else setPlaying(false);
        }, typing ? 80 : 2600);
        return () => clearTimeout(timer);
    }, [running, at, example]);

    const play = (on: boolean) => {
        if (on) setAt({ example: 0, letters: 1 });
        setPlaying(on);
    };
    return { playing, play, example: { ...example, name: example.name.slice(0, at.letters) } };
};

const App: React.FC = () => {
    const [mode, setMode] = useState<Mode>(startMode);
    const [idea, setIdea] = useState<Idea>(firstIdea);
    const [heroInView, setHeroInView] = useState(true);
    const [stageInView, setStageInView] = useState(true);
    const [found, setFound] = useState<string | null>(null);
    const { playing, play, example } = useExamples(mode === 'client' && stageInView);
    const shown = playing && mode === 'client' ? example : idea;
    const projects = useMemo(() => projectsFor(mode), [mode]);

    // The colour in the preview is the colour of the whole page.
    useEffect(() => {
        const { accent, deep, mid, pale, pop } = palettes[shown.palette];
        Object.entries({ accent, deep, mid, pale, pop }).forEach(([key, value]) => document.documentElement.style.setProperty(`--${key}`, value));
        document.querySelector('meta[name="theme-color"]')?.setAttribute('content', heroInView ? pale : '#ffffff');
    }, [shown.palette, heroInView]);

    // Past the opening, the header turns white and the examples wait. Where the controls sit below
    // the preview, the examples wait as soon as the headline is gone, so nothing moves while someone taps.
    useEffect(() => {
        const hero = document.getElementById('top');
        const headline = hero?.querySelector('h1');
        if (!hero || !headline) return;
        const stage = window.matchMedia('(max-width: 1100px)').matches ? headline : hero;
        const observer = new IntersectionObserver((entries) => entries.forEach(({ target, isIntersecting }) => {
            if (target === hero) setHeroInView(isIntersecting);
            if (target === stage) setStageInView(isIntersecting);
        }), { rootMargin: '-72px 0px 0px 0px' });
        observer.observe(hero);
        observer.observe(stage);
        return () => observer.disconnect();
    }, [mode]);

    useEffect(() => {
        if (!found) return;
        const timer = setTimeout(() => setFound(null), 2400);
        return () => clearTimeout(timer);
    }, [found]);

    const switchMode = (next: Mode) => {
        if (next === mode) return;
        setMode(next);
        window.history.replaceState(null, '', next === 'hire' ? '?for=employers' : window.location.pathname);
        window.scrollTo({ top: 0 });
    };

    const openProject = (id: string) => {
        setFound(id);
        document.getElementById(`project-${id}`)?.scrollIntoView({ block: 'start' });
    };

    return (
        <>
            <header className={`top ${heroInView ? 'over-hero' : ''}`}>
                <div className="wrap">
                    <a className="name" href="#top">Joshua Daniel David</a>
                    <div className="switch" role="group" aria-label="Who are you?">
                        <button aria-pressed={mode === 'client'} onClick={() => switchMode('client')}>I need a website</button>
                        <button aria-pressed={mode === 'hire'} onClick={() => switchMode('hire')}>I&rsquo;m hiring</button>
                    </div>
                    <nav aria-label="Page">
                        <a href="#work">Work</a>
                        <a href="#about">About</a>
                        <a href="#contact">Contact</a>
                    </nav>
                </div>
            </header>
            <main>
                {mode === 'client'
                    ? <Builder idea={shown} playing={playing} onPlay={play} onChange={(next) => { play(false); setIdea(next); }} onOpenProject={openProject} />
                    : <Hiring />}
                <Work mode={mode} projects={projects} highlighted={found} />
                {mode === 'client' ? <Approach onHire={() => switchMode('hire')} /> : <Skills onOpenProject={openProject} />}
                <Background mode={mode} />
                <Baguio />
            </main>
            <Contact mode={mode} idea={idea} />
        </>
    );
};

export default App;
