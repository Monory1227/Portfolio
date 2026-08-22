import myPhoto from './assets/WEBSITE.jpg'
import resume from './assets/Resume-Sanghyeok.pdf'

function About() {
    const linkStyle = {
        color: '#2563eb',
        textDecoration: 'none',
        fontSize: '0.9rem',
    }

    return (
        <div id="about" style={{
            minHeight: '100vh',
            backgroundColor: '#ffffff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '6rem 2rem',
        }}>
            <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '4rem',
                maxWidth: '900px',
                flexWrap: 'wrap',
            }}>
                <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '1rem',
                }}>
                    <img
                        src={myPhoto}
                        alt="Sanghyeok Han"
                        style={{
                            width: '280px',
                            height: '340px',
                            objectFit: 'cover',
                            objectPosition: 'center 45%',
                            borderRadius: '4px',
                        }}
                    />

                    <div style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.5rem',
                        fontSize: '0.9rem',
                        color: '#6b7280',
                    }}>
                        <div>
                            Email:{' '}
                            <a href="mailto:hansanghyeok27@gmail.com" style={linkStyle}>hansanghyeok27@gmail.com</a>
                        </div>

                        <div>
                            LinkedIn:{' '}
                            <a href="https://www.linkedin.com/in/sanghyeok-h-b95943238" target="_blank" rel="noopener noreferrer" style={linkStyle}>Sanghyeok Han</a>
                        </div>

                        <div>
                            GitHub:{' '}
                            <a href="https://github.com/Monory1227" target="_blank" rel="noopener noreferrer" style={linkStyle}>Monory1227</a>
                        </div>

                        <div>
                            Resume:{' '}
                            <a href={resume} target="_blank" rel="noopener noreferrer" style={linkStyle}>Download PDF</a>
                        </div>
                    </div>
                </div>

                <div style={{ flex: 1, minWidth: '300px' }}>
                    <p style={{
                        fontSize: '1.15rem',
                        lineHeight: 1.9,
                        color: '#374151',
                        margin: 0,
                    }}>
                        I'm a senior at the University of North Texas majoring in
                        Computer Science. I have a strong interest in software
                        development and enjoy creating web applications as well as
                        mobile applications. I aim to create software that is not
                        only practical but also easily accessible to most, and to
                        leave a real impact on the world of software development.
                    </p>
                </div>
            </div>
        </div>
    )
}

export default About