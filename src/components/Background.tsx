import React from 'react';
import { Plus } from 'lucide-react';
import { Mode, profile } from '../data/portfolio';

const Background: React.FC<{ mode: Mode }> = ({ mode }) => (
    <section className="wrap" id="about">
        <h2>About me</h2>
        <p className="about">
            I live in Baguio City, in the mountains of the northern Philippines. I studied computer science, worked as a business analyst for AI automation, and now build software full time for a company in Australia. On the side I&rsquo;ve built websites, apps and AI tools, including one for a client in the US.
        </p>
        <div className="history" key={mode}>
            {profile.experience.map((job, i) => (
                <details key={job.company} open={mode === 'hire' ? i < 2 : false}>
                    <summary>
                        <span className="when">{job.period.replace(' - ', ' to ').replace('Present', 'now')}</span>
                        <span className="what">{job.role}<span>{job.company}, {job.type.toLowerCase()}</span></span>
                        <Plus size={20} aria-hidden="true" />
                    </summary>
                    <ul>{job.details.map((line) => <li key={line}>{line}</li>)}</ul>
                </details>
            ))}
            {profile.education.map((school) => (
                <details key={school.school}>
                    <summary>
                        <span className="when">{school.period.replace(' - ', ' to ')}</span>
                        <span className="what">{school.degree}<span>{school.school}, {school.honor.toLowerCase()}</span></span>
                        <Plus size={20} aria-hidden="true" />
                    </summary>
                    <ul><li>{school.details}</li></ul>
                </details>
            ))}
            <details>
                <summary>
                    <span className="when">2024 to 2025</span>
                    <span className="what">Certifications<span>{profile.certifications.length} in programming, IT and language AI</span></span>
                    <Plus size={20} aria-hidden="true" />
                </summary>
                <ul>{profile.certifications.map((cert) => <li key={cert.name}>{cert.name}, {cert.issuer}, {cert.date}</li>)}</ul>
            </details>
        </div>
    </section>
);

export default Background;
