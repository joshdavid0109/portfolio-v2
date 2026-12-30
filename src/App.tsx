import React, { useEffect, useMemo, useState } from 'react';
import Approach from './components/Approach';
import Background from './components/Background';
import Builder from './components/Builder';
import Contact from './components/Contact';
import Hiring from './components/Hiring';
import Skills from './components/Skills';
import Work from './components/Work';
import { firstIdea, Idea, palettes } from './data/builder';
import { Mode, projectsFor } from './data/portfolio';

const startMode = (): Mode => (new URLSearchParams(window.location.search).get('for') === 'employers' ? 'hire' : 'client');

const App: React.FC = () => {
    const [mode, setMode] = useState<Mode>(startMode);
    const [idea, setIdea] = useState<Idea>(firstIdea);
    const projects = useMemo(() => projectsFor(mode), [mode]);
    const [projectId, setProjectId] = useState(projects[0].id);

    // The colour picked in the preview is the colour of the whole page.
    useEffect(() => {
        const { accent, deep, mid, pale, pop } = palettes[idea.palette];
        Object.entries({ accent, deep, mid, pale, pop }).forEach(([key, value]) => document.documentElement.style.setProperty(`--${key}`, value));
    }, [idea.palette]);

    const switchMode = (next: Mode) => {
        if (next === mode) return;
        setMode(next);
        setProjectId(projectsFor(next)[0].id);
        window.history.replaceState(null, '', next === 'hire' ? '?for=employers' : window.location.pathname);
        window.scrollTo({ top: 0 });
    };

    const openProject = (id: string) => {
        setProjectId(id);
        requestAnimationFrame(() => {
            const wide = window.matchMedia('(min-width: 900px)').matches;
            document.getElementById(wide ? 'work' : `project-${id}`)?.scrollIntoView({ block: 'start' });
        });
    };

    return (
        <>
            <header className="top">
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
                {mode === 'client' ? <Builder idea={idea} onChange={setIdea} onOpenProject={openProject} /> : <Hiring />}
                <Work mode={mode} projects={projects} activeId={projectId} onSelect={setProjectId} />
                {mode === 'client' ? <Approach onHire={() => switchMode('hire')} /> : <Skills onOpenProject={openProject} />}
                <Background mode={mode} />
            </main>
            <Contact mode={mode} idea={idea} />
        </>
    );
};

export default App;
