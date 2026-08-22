import { useState, useEffect } from 'react'

const phrases = [
    'CS Student & Developer',
    'Full Stack Developer',
    'Mobile App Builder',
    'Always Learning',
    'I\'m Sanghyeok!',
]

function Hero() {
    const [text, setText] = useState('')
    const [phraseIndex, setPhraseIndex] = useState(0)
    const [isDeleting, setIsDeleting] = useState(false)

    useEffect(() => {
        const current = phrases[phraseIndex]

        // Finished typing — pause, then start deleting.
        if (!isDeleting && text === current) {
            const pause = setTimeout(() => setIsDeleting(true), 1500)
            return () => clearTimeout(pause)
        }

        // Finished deleting — move to the next phrase.
        if (isDeleting && text === '') {
            setIsDeleting(false)
            setPhraseIndex((phraseIndex + 1) % phrases.length)
            return
        }

        // Otherwise, add or remove one character.
        const speed = isDeleting ? 40 : 90
        const timer = setTimeout(() => {
            setText(isDeleting
                ? current.slice(0, text.length - 1)
                : current.slice(0, text.length + 1)
            )
        }, speed)

        return () => clearTimeout(timer)
    }, [text, isDeleting, phraseIndex])

    return (
        <div id="home" style={{
            position: 'relative',
            minHeight: 'calc(100vh - 65px)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            padding: '2rem',
        }}>
            <div style={{
                backgroundColor: 'rgba(255, 255, 255, 0.75)',
                border: '1px solid rgba(255, 255, 255, 0.9)',
                outline: '1px solid rgba(255, 255, 255, 0.5)',
                outlineOffset: '8px',
                padding: '4rem 5rem',
                textAlign: 'center',
                maxWidth: '600px',
            }}>
                <h1 style={{
                    fontSize: '3rem',
                    marginBottom: '1rem',
                    fontWeight: 600,
                    color: '#1a1a2e',
                }}>
                    Hello, Welcome!
                </h1>

                <p style={{
                    fontSize: '1.1rem',
                    color: '#6b7280',
                    lineHeight: 1.7,
                    minHeight: '1.7em',
                }}>
                    {text}
                    <span style={{ opacity: 0.6 }}>|</span>
                </p>
            </div>

            <div
                onClick={() => document.getElementById('about').scrollIntoView({ behavior: 'smooth' })}
                style={{
                    position: 'absolute',
                    bottom: '2.5rem',
                    cursor: 'pointer',
                    fontSize: '2.5rem',
                    color: '#6b7280',
                    animation: 'bounce 2s ease-in-out infinite',
                }}
            >
                ↓
            </div>
        </div>
    )
}

export default Hero