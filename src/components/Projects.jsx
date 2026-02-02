import React from 'react';

const projectsData = [
    {
        title: 'E-Commerce Dashboard',
        description: 'A comprehensive dashboard for managing online stores, featuring real-time analytics and inventory management.',
        tech: ['React', 'Node.js', 'MongoDB'],
        link: '#'
    },
    {
        title: 'Task Management App',
        description: 'A minimal task manager for personal productivity with drag-and-drop functionality.',
        tech: ['Vue.js', 'Firebase', 'Tailwind'],
        link: '#'
    },
    {
        title: 'Weather Visualizer',
        description: 'Real-time weather data visualization using D3.js and OpenWeatherMap API.',
        tech: ['JavaScript', 'D3.js', 'API'],
        link: '#'
    }
];

const ProjectCard = ({ project }) => (
    <div style={{
        backgroundColor: 'var(--surface-color)',
        padding: '2rem',
        borderRadius: '8px',
        transition: 'transform 0.3s ease',
        cursor: 'default'
    }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
            <h3 style={{ margin: 0 }}>{project.title}</h3>
            <a href={project.link} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent-color)' }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
            </a>
        </div>
        <p style={{ fontSize: '0.95rem', marginBottom: '1.5rem' }}>{project.description}</p>
        <ul style={{ display: 'flex', gap: '1rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
            {project.tech.map((t, i) => <li key={i}>{t}</li>)}
        </ul>
    </div>
);

const Projects = () => {
    return (
        <section id="projects" className="container">
            <h2 style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <span style={{ color: 'var(--accent-color)', fontSize: '1.5rem' }}>02.</span>
                Some Things I've Built
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '2rem', marginTop: '3rem' }}>
                {projectsData.map((project, index) => (
                    <ProjectCard key={index} project={project} />
                ))}
            </div>
        </section>
    );
};

export default Projects;
