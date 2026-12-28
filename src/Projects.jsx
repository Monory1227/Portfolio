const projects = [
    {
        title: 'ChorePal',
        accent: '#2563eb',
        status: 'Live on GitHub',
        description:
            'A cross-platform family chore app built with a team of five. ' +
            'Parents assign and track chores, kids complete them and earn ' +
            'rewards. Native iOS in SwiftUI and native Android in Kotlin with ' +
            'Jetpack Compose, sharing one Firebase backend with role-based ' +
            'access control.',
        tech: ['Kotlin', 'SwiftUI', 'Jetpack Compose', 'Firebase'],
        link: 'https://github.com/Monory1227/Capstone-Project-ChorePal',
    },
    {
        title: 'Food Mood Generator',
        accent: '#d97706',
        status: 'Personal project',
        description:
            'A desktop app that suggests meals based on how you are feeling. ' +
            'Takes a short description of your mood and returns a matching ' +
            'dish using the Gemini API, wrapped in a simple Tkinter interface.',
        tech: ['Python', 'Tkinter', 'Gemini API'],
        link: 'https://github.com/Monory1227/Food-Mood-Generator/tree/main',
    },
    {
        title: 'Data Dashboard',
        accent: '#059669',
        status: 'Personal project',
        description:
            'A Flask dashboard showing Lewisville weather history and SPY daily ' +
            'closing prices. Python scripts collect data from two public APIs into ' +
            'SQLite, and Chart.js draws the charts.',
        tech: ['Flask', 'Python', 'SQLite', 'Chart.js'],
        link: 'https://github.com/Monory1227/data-dashboard',
        demo: 'https://fruitnoobs.pythonanywhere.com',
    },
        {
        title: 'Chess Engine',
        accent: '#000000',
        status: 'In progress',
        description: 'A chess engine written from scratch in modern C++. Given any chess position, it searches ahead through possible move sequences and returns the move it judges best. It uses bitboards for efficient board representation and implements the alpha-beta pruning algorithm for move evaluation.',
        tech: ['C++', 'CMake', 'Bitboards', 'Alpha-Beta Search'],
        link: 'https://github.com/Monory1227/ChessBot',
    },
    {
        title: "Owner's Manual Q&A",
        accent: '#7c3aed',
        status: 'Personal project',
        description:
            'A command-line tool that answers questions about a car owner\'s manual. ' +
            'It searches the PDF for the most relevant pages, then has Claude ' +
            'answer from only those pages and cite the page number.',
        tech: ['Python', 'Claude API', 'BM25', 'RAG'],
        link: 'https://github.com/Monory1227/manual-qa',
    },

]

function Projects() {
    return (
        <div id="projects" style={{
            minHeight: '100vh',
            backgroundColor: '#bbdfd9',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            padding: '6rem 2rem',
        }}>
            <div style={{ maxWidth: '1100px', margin: '0 auto', width: '100%' }}>
                <h2 style={{
                    fontSize: '0.8rem',
                    letterSpacing: '0.25em',
                    textTransform: 'uppercase',
                    color: '#6b7280',
                    fontWeight: 400,
                    marginBottom: '2.5rem',
                }}>
                    Projects
                </h2>

                <div style={{
                    display: 'flex',
                    gap: '2rem',
                    flexWrap: 'wrap',
                    alignItems: 'stretch',
                }}>
                    {projects.map((project) => (
                        <div
                            key={project.title}
                            style={{
                                flex: '1 1 300px',
                                border: '1px solid #7fb3aa',
                                borderTop: `3px solid ${project.accent}`,
                                borderRadius: '4px',
                                padding: '2rem',
                                display: 'flex',
                                flexDirection: 'column',
                            }}
                        >
                            <h3 style={{
                                fontSize: '1.2rem',
                                fontWeight: 600,
                                color: '#1a1a2e',
                                marginBottom: '0.4rem',
                            }}>
                                {project.title}
                            </h3>

                            <div style={{
                                fontSize: '0.72rem',
                                letterSpacing: '0.12em',
                                textTransform: 'uppercase',
                                color: project.accent,
                                marginBottom: '1.25rem',
                            }}>
                                {project.status}
                            </div>

                            <p style={{
                                fontSize: '0.92rem',
                                lineHeight: 1.8,
                                color: '#374151',
                                marginBottom: '1.5rem',
                                flex: 1,
                            }}>
                                {project.description}
                            </p>

                            <div style={{
                                display: 'flex',
                                flexWrap: 'wrap',
                                gap: '0.5rem',
                                marginBottom: project.link ? '1.25rem' : 0,
                            }}>
                                {project.tech.map((item) => (
                                    <span
                                        key={item}
                                        style={{
                                            fontSize: '0.78rem',
                                            color: '#6b7280',
                                            border: '1px solid #7fb3aa',
                                            borderRadius: '3px',
                                            padding: '0.3rem 0.6rem',
                                        }}
                                    >
                                        {item}
                                    </span>
                                ))}
                            </div>
                            
                            {project.link && (
                                <a href={project.link} target="_blank" rel="noopener noreferrer" style={{ fontSize: '0.85rem', color: project.accent, textDecoration: 'none' }}>View on GitHub →</a>
                            )}
                            {project.demo && (
                                <a href={project.demo} target="_blank" rel="noopener noreferrer" style={{ fontSize: '0.85rem', color: project.accent, textDecoration: 'none' }}>View Demo →</a>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default Projects