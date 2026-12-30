import React, { useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import { Mode, Project } from '../data/portfolio';
import Lightbox from './Lightbox';

interface Props {
    mode: Mode;
    projects: Project[];
    activeId: string;
    onSelect: (id: string) => void;
}

const Work: React.FC<Props> = ({ mode, projects, activeId, onSelect }) => {
    const [shown, setShown] = useState<Record<string, number>>({});
    const [fullScreen, setFullScreen] = useState(false);
    const active = projects.find((p) => p.id === activeId) ?? projects[0];
    const index = shown[active.id] ?? 0;
    const count = active.images.length;
    const show = (i: number) => setShown((prev) => ({ ...prev, [active.id]: (i + count) % count }));

    const stage = (
        <div className="stage">
            <button className="screen" onClick={() => setFullScreen(true)} aria-label={`View ${active.name} full screen`}>
                <img key={active.images[index]} src={active.images[index]} alt={`${active.name}, screen ${index + 1} of ${count}`} />
            </button>
            <div className="stage-bar">
                <button onClick={() => show(index - 1)} aria-label="Previous screen"><ChevronLeft size={20} /></button>
                <span aria-live="polite">{index + 1} of {count}</span>
                <button onClick={() => show(index + 1)} aria-label="Next screen"><ChevronRight size={20} /></button>
                <button className="full" onClick={() => setFullScreen(true)}><Maximize2 size={15} aria-hidden="true" /> Full screen</button>
            </div>
        </div>
    );

    return (
        <section className="wrap work" id="work">
            <h2>Things I&rsquo;ve built</h2>
            <div className="work-grid">
                <ul className="projects">
                    {projects.map((p) => {
                        const open = p.id === active.id;
                        return (
                            <li key={p.id} id={`project-${p.id}`} className={open ? 'open' : ''}>
                                <h3>
                                    <button aria-expanded={open} onClick={() => onSelect(p.id)} onPointerEnter={() => { new Image().src = p.images[0]; }}>
                                        {p.name}<span>{p.kind}</span>
                                    </button>
                                </h3>
                                {open && (
                                    <div className="project-body">
                                        <div className="stage-inline">{stage}</div>
                                        <p>{mode === 'client' ? p.forClients : p.forEmployers}</p>
                                        {mode === 'hire' && <p className="tech">{p.tech.join(', ')}</p>}
                                        {p.note && <p className="note">{p.note}</p>}
                                        {p.liveUrl && <a className="link" href={p.liveUrl} target="_blank" rel="noreferrer">Visit the live site <ArrowUpRight size={16} aria-hidden="true" /></a>}
                                    </div>
                                )}
                            </li>
                        );
                    })}
                </ul>
                <div className="stage-side">{stage}</div>
            </div>
            {fullScreen && <Lightbox images={active.images} index={index} title={active.name} onChange={show} onClose={() => setFullScreen(false)} />}
        </section>
    );
};

export default Work;
