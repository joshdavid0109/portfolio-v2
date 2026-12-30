import React, { useState } from 'react';
import { ArrowUpRight, Maximize2 } from 'lucide-react';
import { Mode, Project } from '../data/portfolio';
import Lightbox from './Lightbox';

const Work: React.FC<{ mode: Mode; projects: Project[]; highlighted: string | null }> = ({ mode, projects, highlighted }) => {
    const [open, setOpen] = useState<{ project: Project; index: number } | null>(null);

    return (
        <section className="wrap" id="work">
            <h2>Things I&rsquo;ve built</h2>
            <ul className="tiles">
                {projects.map((p) => (
                    <li key={p.id} id={`project-${p.id}`} className={p.id === highlighted ? 'found' : ''}>
                        <button className="art" onClick={() => setOpen({ project: p, index: 0 })} aria-label={`See ${p.images.length} screens of ${p.name}`}>
                            <span className="browser"><img src={p.images[0]} alt="" loading="lazy" /></span>
                            {p.phone && <span className="handset"><img src={p.phone} alt="" loading="lazy" /></span>}
                            <span className="more"><Maximize2 size={15} aria-hidden="true" /> {p.images.length} screens</span>
                        </button>
                        <div className="tile-text">
                            <h3>{p.name}<span>{p.kind}</span></h3>
                            <div>
                                <p>{mode === 'client' ? p.forClients : p.forEmployers}</p>
                                {mode === 'hire' && <p className="tech">{p.tech.join(', ')}</p>}
                                {p.note && <p className="note">{p.note}</p>}
                                {p.liveUrl && <a className="link" href={p.liveUrl} target="_blank" rel="noreferrer" aria-label={`Visit the live ${p.name} site`}>Visit the live site <ArrowUpRight size={16} aria-hidden="true" /></a>}
                            </div>
                        </div>
                    </li>
                ))}
            </ul>
            {open && (
                <Lightbox
                    images={open.project.images}
                    index={open.index}
                    title={open.project.name}
                    onChange={(index) => setOpen({ ...open, index })}
                    onClose={() => setOpen(null)}
                />
            )}
        </section>
    );
};

export default Work;
