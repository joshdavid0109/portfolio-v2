import React, { useEffect, useState } from 'react';
import { Lock, Pause, Play, Plus, ShoppingBag } from 'lucide-react';
import { Business, FeatureId, Idea, nameSize } from '../data/builder';
import Scene from './Scene';

const domain = (name: string) => `${name.normalize('NFD').toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]/g, '') || 'yourbusiness'}.com`;

const nextDays = () =>
    Array.from({ length: 5 }, (_, i) => {
        const day = new Date();
        day.setDate(day.getDate() + i + 1);
        return day;
    });

/** The small website that builds itself from the visitor's choices. Its buttons really work. */
const MiniSite: React.FC<{ idea: Idea; business: Business; playing: boolean; onPlay: (play: boolean) => void }> = ({ idea, business, playing, onPlay }) => {
    const [day, setDay] = useState(1);
    const [bag, setBag] = useState(0);
    const [paid, setPaid] = useState(false);
    const days = nextDays();
    const has = (id: FeatureId) => idea.features.includes(id);
    const name = idea.name.trim() || 'Your Business';
    const chosen = days[day];

    useEffect(() => {
        setBag(0);
        setPaid(false);
    }, [business.id]);

    // On small screens it sits in the picture, on larger ones it leans out of the window.
    const phone = has('app') && (
        <div className="phone" aria-hidden="true">
            <div>
                <Scene business={business.id} />
                <p style={nameSize(name) as React.CSSProperties}>{name}</p>
                <span>{has('book') ? business.bookAction : business.action}</span>
            </div>
        </div>
    );

    return (
        <div className="preview" role="group" aria-label={`Preview of a website for ${name}`}>
            <div className="window">
                <div className="address"><Lock size={11} aria-hidden="true" /><span>{domain(name)}</span>
                    <button onClick={() => onPlay(!playing)} aria-label={playing ? 'Pause the examples' : 'Play some examples'}>{playing ? <Pause size={15} /> : <Play size={15} />}</button>
                </div>
                <div className="mini-hero">
                    <div className="mini-text">
                        <div className="mini-nav">
                            {business.nav.map((item) => <span key={item}>{item}</span>)}
                            {has('sell') && <span className="bag"><ShoppingBag size={14} aria-hidden="true" /> {bag}</span>}
                        </div>
                        <div>
                            <p className="mini-name" style={nameSize(name) as React.CSSProperties}>{name}</p>
                            <p className={`mini-line ${has('edit') ? 'editing' : ''}`}>{business.line}</p>
                            <span className="mini-action">{has('book') ? business.bookAction : business.action}</span>
                        </div>
                    </div>
                    <div className="mini-picture">
                        <Scene business={business.id} />
                        {has('ai') && (
                            <div className="chat">
                                <p>{business.question}</p>
                                <p>{business.answer}</p>
                            </div>
                        )}
                    </div>
                    {phone}
                </div>

                {(has('book') || has('sell') || has('pay')) && (
                    <div className={`mini-blocks ${has('app') ? 'beside-phone' : ''}`}>
                        {has('book') && (
                            <div className="block">
                                <p>{chosen.toLocaleDateString('en', { weekday: 'long', month: 'long', day: 'numeric' })}</p>
                                <div className="days">
                                    {days.map((d, i) => (
                                        <button key={i} aria-pressed={i === day} aria-label={d.toLocaleDateString('en', { weekday: 'long', day: 'numeric' })} onClick={() => setDay(i)}>
                                            <span>{d.toLocaleDateString('en', { weekday: 'short' }).slice(0, 2)}</span>{d.getDate()}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}
                        {has('sell') && (
                            <div className="block">
                                {business.products.map((product, i) => (
                                    <button key={product.name} className="product" onClick={() => setBag((n) => n + 1)} aria-label={`Add ${product.name} to the bag`}>
                                        <i className={i ? 'swatch-b' : 'swatch-a'} />
                                        <span>{product.name}<br /><b>${product.price}</b></span>
                                        <Plus size={16} aria-hidden="true" />
                                    </button>
                                ))}
                            </div>
                        )}
                        {has('pay') && (
                            <div className="block">
                                <p>{paid ? 'Payment received' : 'Card ending 4242'}</p>
                                <button className={`pay ${paid ? 'done' : ''}`} onClick={() => setPaid((p) => !p)}>
                                    {paid ? 'Paid. Thank you!' : `Pay $${business.products[0].price}.00`}
                                </button>
                            </div>
                        )}
                    </div>
                )}
            </div>

            {phone}
        </div>
    );
};

export default MiniSite;
