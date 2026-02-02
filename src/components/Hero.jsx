import React from 'react';

const Hero = () => {
    return (
        <section className="container" style={{ minHeight: '80vh', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <div className="animate-fade-in">
                <h4 style={{ color: 'var(--accent-color)', marginBottom: '1rem' }}>Hi, my name is</h4>
                <h1 style={{ marginBottom: '1rem' }}>Priyanshi.</h1>
                <h2 style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>I build things for the web.</h2>
                <p style={{ maxWidth: '600px', fontSize: '1.1rem' }}>
                    I'm a software engineer specializing in building (and occasionally designing) exceptional digital experiences.
                    Currently, I'm focused on building accessible, human-centered products.
                </p>
                <div style={{ marginTop: '3rem' }}>
                    <a href="#projects" className="btn">Check out my work</a>
                </div>
            </div>
        </section>
    );
};

export default Hero;
