import React from 'react';

const steps = [
    {
        title: 'First, I learn your business',
        text: 'We talk about how you work, who your customers are and what the site has to do. You don\u2019t need to know the technical words.',
        proof: 'I spent six months as a business analyst at Pop AI Technologies, mapping how companies run and finding what to automate.',
    },
    {
        title: 'Then I build it',
        text: 'The website, the phone app and the screens your staff use behind them, all from one person you can message directly.',
        proof: 'D\u2019Xplorer has all three: a booking site, a phone app and an admin panel.',
    },
    {
        title: 'Then I look after it',
        text: 'A business changes, and its website should too. Fixes, updates and new features carry on after launch.',
        proof: 'That is my day job now: I maintain and extend a CRM for a company in Australia.',
    },
];

const Approach: React.FC<{ onHire: () => void }> = ({ onHire }) => (
    <section className="wrap" id="approach">
        <h2>How we&rsquo;d work together</h2>
        <ol className="steps">
            {steps.map((s) => (
                <li key={s.title}>
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                    <p className="proof">{s.proof}</p>
                </li>
            ))}
        </ol>
        <p className="aside">Want the technical side? <button className="link" onClick={onHire}>See the version for employers</button></p>
    </section>
);

export default Approach;
