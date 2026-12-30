import React, { useEffect, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { Idea, ideaEmail } from '../data/builder';
import { Mode, profile } from '../data/portfolio';

/** Baguio City is UTC+8 all year. */
const localTime = (now: Date): string => {
    const time = now.toLocaleTimeString('en', { hour: 'numeric', minute: '2-digit', timeZone: 'Asia/Manila' });
    const hours = Math.round(((480 + now.getTimezoneOffset()) / 60) * 2) / 2;
    const gap = hours === 0 ? 'the same time as you' : `${Math.abs(hours)} ${Math.abs(hours) === 1 ? 'hour' : 'hours'} ${hours > 0 ? 'ahead of' : 'behind'} you`;
    return `It\u2019s ${time} here in Baguio City, ${gap}.`;
};

const Contact: React.FC<{ mode: Mode; idea: Idea }> = ({ mode, idea }) => {
    const [now, setNow] = useState(() => new Date());
    const [copied, setCopied] = useState(false);
    const { email, phone, linkedin, github, resume } = profile.contact;
    const message = ideaEmail(idea);
    const query = mode === 'client' ? `?subject=${encodeURIComponent(message.subject)}&body=${encodeURIComponent(message.body)}` : '';

    useEffect(() => {
        const timer = setInterval(() => setNow(new Date()), 15000);
        return () => clearInterval(timer);
    }, []);

    const copy = async () => {
        try {
            await navigator.clipboard.writeText(email);
            setCopied(true);
            setTimeout(() => setCopied(false), 2500);
        } catch {
            // Clipboard blocked: the address is on screen and links to an email.
        }
    };

    return (
        <footer className="contact" id="contact">
            <div className="wrap">
                <h2>{mode === 'hire' ? 'Tell me about the role.' : `Tell me about ${idea.name.trim() || 'your business'}.`}</h2>
                <p className="email">
                    <a href={`mailto:${email}${query}`}>{email}</a>
                    <button onClick={copy} aria-label="Copy email address">{copied ? <Check size={20} /> : <Copy size={20} />}<span>{copied ? 'Copied' : 'Copy'}</span></button>
                </p>
                <div className="contact-foot">
                    <p>{localTime(now)}</p>
                    <nav aria-label="Contact links">
                        <a href={`tel:${phone.replace(/\s/g, '')}`}>{phone}</a>
                        <a href={linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
                        <a href={github} target="_blank" rel="noreferrer">GitHub</a>
                        <a href={resume} target="_blank" rel="noreferrer">Resume</a>
                    </nav>
                </div>
            </div>
        </footer>
    );
};

export default Contact;
