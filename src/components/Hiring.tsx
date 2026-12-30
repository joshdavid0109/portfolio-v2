import React from 'react';
import { profile } from '../data/portfolio';

/** The opening for employers: who, what, where, and the resume. */
const Hiring: React.FC = () => {
    const [now] = profile.experience;
    const [degree] = profile.education;
    return (
        <section className="hero" id="top"><div className="wrap">
            <h1 className="headline">Web, mobile and AI, from first requirement to production.</h1>
            <p className="lede">
                I&rsquo;m {profile.name}, a full-stack developer and former AI business analyst. I turn manual workflows into working software.
            </p>
            <div className="send">
                <a className="button" href={profile.contact.resume} download>Download my resume</a>
                <a className="link" href={profile.contact.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
                <a className="link" href={profile.contact.github} target="_blank" rel="noreferrer">GitHub</a>
            </div>
            <dl className="glance">
                <div><dt>Now</dt><dd>{now.role}<span>{now.company}, full time and remote</span></dd></div>
                <div><dt>Main tools</dt><dd>TypeScript, React, Next.js, NestJS<span>Laravel, Flutter, PostgreSQL, AWS</span></dd></div>
                <div><dt>Degree</dt><dd>BS Computer Science, magna cum laude<span>{degree.school}, 2025</span></dd></div>
                <div><dt>Based in</dt><dd>{profile.contact.location}<span>Working remotely with teams in Australia and the US</span></dd></div>
            </dl>
        </div></section>
    );
};

export default Hiring;
