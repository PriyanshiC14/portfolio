import React from 'react';

const About = () => {
    return (
        <section id="about" className="container">
            <h2 style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <span style={{ color: 'var(--accent-color)', fontSize: '1.5rem' }}>01.</span>
                About Me
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: '3fr 2fr', gap: '4rem', alignItems: 'start' }}>
                <div>
                    <p>
                        Hello! My name is Priyanshi and I enjoy creating things that live on the internet. My interest in web development started back in 2020 when I decided to try editing custom Tumblr themes — turns out hacking together HTML & CSS is pretty fun!
                    </p>
                    <p>
                        Fast-forward to today, and I've had the privilege of building software for a variety of clients. My main focus these days is building accessible, inclusive products and digital experiences.
                    </p>
                    <p>Here are a few technologies I've been working with recently:</p>
                    <ul style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(2, minmax(140px, 200px))',
                        gap: '0.5rem',
                        marginTop: '1rem',
                        paddingLeft: '0'
                    }}>
                        {['JavaScript (ES6+)', 'React', 'Node.js', 'Typescript', 'WordPress', 'Python'].map(item => (
                            <li key={item} style={{ position: 'relative', paddingLeft: '20px' }}>
                                <span style={{ position: 'absolute', left: 0, color: 'var(--accent-color)' }}>▹</span> {item}
                            </li>
                        ))}
                    </ul>
                </div>
                <div style={{ position: 'relative' }}>
                    <div style={{
                        width: '100%',
                        maxWidth: '300px',
                        aspectRatio: '1',
                        backgroundColor: 'var(--surface-color)',
                        borderRadius: '4px',
                        position: 'relative'
                    }}>
                        {/* Placeholder for image */}
                        <div style={{
                            position: 'absolute',
                            inset: '0',
                            border: '2px solid var(--accent-color)',
                            transform: 'translate(15px, 15px)',
                            borderRadius: '4px',
                            zIndex: -1
                        }}></div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
