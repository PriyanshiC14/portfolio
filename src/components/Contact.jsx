import React from 'react';

const Contact = () => {
    return (
        <section id="contact" className="container" style={{ textAlign: 'center', maxWidth: '600px', marginBottom: '8rem' }}>
            <p style={{ color: 'var(--accent-color)', marginBottom: '1rem' }}>03. What's Next?</p>
            <h2 style={{ fontSize: '3rem', marginBottom: '1.5rem' }}>Get In Touch</h2>
            <p style={{ marginBottom: '3rem' }}>
                Although I'm not currently looking for any new opportunities, my inbox is always open. Whether you have a question or just want to say hi, I'll try my best to get back to you!
            </p>
            <a href="mailto:email@example.com" className="btn btn-outline" style={{ padding: '1rem 2rem' }}>Say Hello</a>
        </section>
    );
};

export default Contact;
