import { useState } from 'react'

function Navbar() {
    const [isOpen, setIsOpen] = useState(false)
    const [hovered, setHovered] = useState(null)

    const goTo = (id) => {
        document.getElementById(id).scrollIntoView({ behavior: 'smooth' })
        setIsOpen(false)
    }

    const links = [
        { id: 'home', label: 'Home' },
        { id: 'about', label: 'About' },
        { id: 'projects', label: 'Projects' },
        { id: 'education', label: 'Education' },
    ]

    return (
        <nav style={{
            position: 'sticky',
            top: 0,
            zIndex: 20,
            backgroundColor: '#ffffff',
            borderBottom: '1px solid #e5e7eb',
            padding: '1.25rem 2rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
        }}>
<span
    onClick={() => goTo('home')}
    style={{
        fontSize: '1.1rem',
        fontWeight: 700,
        color: '#1a1a2e',
        cursor: 'pointer',
    }}
>
    SH
</span>

            <button
                onClick={() => setIsOpen(!isOpen)}
                style={{
                    position: 'relative',
                    zIndex: 40,
                    background: 'none',
                    border: 'none',
                    fontSize: '1.5rem',
                    lineHeight: 1,
                    cursor: 'pointer',
                    color: '#1a1a2e',
                    opacity: isOpen ? 0 : 1,
                    transition: 'opacity 0.2s ease'
                }}
            >
                ☰
            </button>

            <div
                onClick={() => setIsOpen(false)}
                style={{
                    position: 'fixed',
                    zIndex: 25,
                    top: 0,
                    left: 0,
                    width: '100vw',
                    height: '100vh',
                    backgroundColor: 'rgba(0, 0, 0, 0.4)',
                    opacity: isOpen ? 1 : 0,
                    pointerEvents: isOpen ? 'auto' : 'none',
                    transition: 'opacity 0.3s ease',
                }}
            />

            <ul style={{
                position: 'fixed',
                zIndex: 30,
                top: 0,
                right: 0,
                height: '100vh',
                width: '300px',
                backgroundColor: '#2b2b2b',
                listStyle: 'none',
                padding: '3rem 2.5rem',
                margin: 0,
                display: 'flex',
                flexDirection: 'column',
                gap: '1.5rem',
                transform: isOpen ? 'translateX(0)' : 'translateX(100%)',
                transition: 'transform 0.3s ease',
            }}>
                <li
                    onClick={() => setIsOpen(false)}
                    style={{
                        cursor: 'pointer',
                        fontSize: '1.1rem',
                        color: '#9a9a9a',
                        alignSelf: 'flex-end',
                        marginBottom: '1.5rem',
                        lineHeight: 1,
                    }}
                >
                    ✕
                </li>

                {links.map((link, index) => (
                    <li
                        key={link.id}
                        onClick={() => goTo(link.id)}
                        onMouseEnter={() => setHovered(link.id)}
                        onMouseLeave={() => setHovered(null)}
                        style={{
                            cursor: 'pointer',
                            fontSize: '0.8rem',
                            fontWeight: 400,
                            letterSpacing: '0.25em',
                            textTransform: 'uppercase',
                            color: hovered === link.id ? '#ffffff' : '#8a8a8a',
                            textDecoration: hovered === link.id ? 'line-through' : 'none',
                            transition: 'color 0.2s ease',
                            opacity: isOpen ? 1 : 0,
                            transform: isOpen ? 'translateX(0)' : 'translateX(20px)',
                            transitionDelay: isOpen ? `${0.15 + index * 0.08}s` : '0s',
                        }}
                    >
                        {link.label}
                    </li>
                ))}
            </ul>
        </nav>
    )
}

export default Navbar