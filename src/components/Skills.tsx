import React, { useMemo, useState } from 'react';
import { profile, usesOf } from '../data/portfolio';

/** Pick a skill, see the jobs and projects where it was used. */
const Skills: React.FC<{ onOpenProject: (id: string) => void }> = ({ onOpenProject }) => {
    const uses = useMemo(() => new Map(profile.skills.flatMap((g) => g.skills.map((s) => [s, usesOf(s)] as const))), []);
    const [picked, setPicked] = useState('PostgreSQL');
    const found = uses.get(picked) ?? [];

    return (
        <section className="wrap" id="skills">
            <h2>Skills, and where I used them</h2>
            <div className="skills-grid">
                <dl className="skills">
                    {profile.skills.map((group) => (
                        <div key={group.title}>
                            <dt>{group.title}</dt>
                            <dd>
                                {group.skills.map((s) => uses.get(s)!.length
                                    ? <button key={s} aria-pressed={s === picked} onClick={() => setPicked(s)}>{s}</button>
                                    : <span key={s}>{s}</span>)}
                            </dd>
                        </div>
                    ))}
                </dl>
                <div className="uses" aria-live="polite">
                    <h3>{picked}</h3>
                    <ul key={picked}>
                        {found.map((u) => (
                            <li key={u.where}>
                                {u.projectId ? <button className="link" onClick={() => onOpenProject(u.projectId!)}>{u.where}</button> : <b>{u.where}</b>}
                                <p>{u.how}</p>
                            </li>
                        ))}
                    </ul>
                    <p className="note">Pick any underlined skill.</p>
                </div>
            </div>
        </section>
    );
};

export default Skills;
