function Education() {
    const coursework = [
        'Data Structures',
        'Algorithms',
        'Computer Networks',
        'Cybersecurity',
        'Linear Algebra',
        'Operating Systems',
        'Automata Theory',
        'Database Systems',
        'Software Engineering',
    ]

    const skills = [
        'C++',
        'Python',
        'JavaScript',
        'Java',
        'Kotlin',
        'React',
        'Flask',
        'Jetpack Compose',
        'Firebase',
        'Git',
        'SQL',
        'Swift',
        'HTML',
        'Excel Certified',
        'Korean (Native)',
        'English (Fluent)',
    ]

    return (
        <div id="education" style={{
            minHeight: '100vh',
            backgroundColor: '#bbdfd9',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            padding: '6rem 2rem',
        }}>
            <div style={{ maxWidth: '900px', margin: '0 auto', width: '100%' }}>
                <h2 style={{
                    fontSize: '0.8rem',
                    letterSpacing: '0.25em',
                    textTransform: 'uppercase',
                    color: '#000000',
                    fontWeight: 400,
                    marginBottom: '2rem',
                }}>
                    Education
                </h2>

                <div style={{
                    display: 'flex',
                    gap: '4rem',
                    flexWrap: 'wrap',
                    alignItems: 'flex-start',
                }}>
                    <div style={{
                        flex: '1 1 340px',
                        border: '1px solid #000000',
                        borderRadius: '4px',
                        padding: '2rem',
                    }}>
                        <h3 style={{
                            fontSize: '1.25rem',
                            fontWeight: 600,
                            color: '#000000',
                            marginBottom: '0.35rem',
                        }}>
                            B.S. in Computer Science
                        </h3>

                        <p style={{
                            fontSize: '1rem',
                            color: '#000000',
                            marginBottom: '1.25rem',
                        }}>
                            University of North Texas
                        </p>

                        <div style={{
                            fontSize: '0.9rem',
                            color: '#000000',
                            lineHeight: 2,
                            paddingBottom: '1.5rem',
                            marginBottom: '1.5rem',
                            borderBottom: '1px solid rgba(0, 0, 0, 0.2)',
                        }}>
                            <div>Expected December 2026</div>
                            <div>GPA 3.6</div>
                            <div>Dean's List &amp; Honors List recipient</div>
                        </div>

                        <h4 style={{
                            fontSize: '0.72rem',
                            letterSpacing: '0.2em',
                            textTransform: 'uppercase',
                            color: '#000000',
                            fontWeight: 400,
                            marginBottom: '0.9rem',
                        }}>
                            Relevant Coursework
                        </h4>

                        <div style={{
                            fontSize: '0.9rem',
                            color: '#000000',
                            lineHeight: 1.9,
                        }}>
                            {coursework.join(' · ')}
                        </div>
                    </div>

                    <div style={{ flex: '1 1 340px' }}>
                        <h3 style={{
                            fontSize: '0.8rem',
                            letterSpacing: '0.25em',
                            textTransform: 'uppercase',
                            color: '#000000',
                            fontWeight: 400,
                            marginBottom: '1.25rem',
                        }}>
                            Skills
                        </h3>

                        <div style={{
                            display: 'flex',
                            flexWrap: 'wrap',
                            gap: '0.6rem',
                        }}>
                            {skills.map((skill) => (
                                <span
                                    key={skill}
                                    style={{
                                        border: '1px solid #000000',
                                        borderRadius: '3px',
                                        padding: '0.45rem 0.85rem',
                                        fontSize: '0.85rem',
                                        color: '#000000',
                                    }}
                                >
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Education