const experience = [
    {
        role: 'Mobile Expert',
        company: 'T-Mobile',
        dates: 'June 2023 – August 2026',
        points: [
            'Consulted customers on technical product options, wireless plans, and promotions to identify the best fit for their needs.',
            'Consistently met and exceeded sales goals in a high-volume retail environment.',
            'Troubleshot device and account issues, translating technical detail into terms non-technical customers could act on.',
        ],
    },
    {
        role: 'Athlete',
        company: 'Nike',
        dates: 'May 2022 – September 2022',
        points: [
            'Assisted customers in selecting products by assessing individual needs and providing informed recommendations.',
            'Managed inventory and operated POS systems to process purchases, returns, and exchanges accurately.',
        ],
    },
    {
        role: 'Food Runner',
        company: 'Prairie House Steakhouse',
        dates: 'March 2021 – December 2021',
        points: [
            'Coordinated accurate and timely delivery of orders in a high-volume dining environment.',
        ],
    },
    {
        role: 'Crewmember',
        company: "Raising Cane's",
        dates: 'August 2020 – February 2021',
        points: [
            'Executed order-taking, processing, and food packaging efficiently in a fast-paced, high-volume setting.',
        ],
    },
]

function Experience() {
    return (
        <div id="experience" style={{
            minHeight: '100vh',
            backgroundColor: '#ffffff',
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
                    Experience
                </h2>

                <div style={{
                    display: 'flex',
                    gap: '1.5rem',
                    flexWrap: 'wrap',
                    alignItems: 'stretch',
                }}>
                    {experience.map((job) => (
                        <div
                            key={job.company}
                            style={{
                                flex: '1 1 230px',
                                border: '1px solid #e5e7eb',
                                borderRadius: '4px',
                                padding: '1.75rem',
                                display: 'flex',
                                flexDirection: 'column',
                            }}
                        >
                            <h3 style={{
                                fontSize: '1.05rem',
                                fontWeight: 600,
                                color: '#1a1a2e',
                                marginBottom: '0.3rem',
                            }}>
                                {job.role}
                            </h3>

                            <p style={{
                                fontSize: '0.95rem',
                                color: '#374151',
                                marginBottom: '0.3rem',
                            }}>
                                {job.company}
                            </p>

                            <p style={{
                                fontSize: '0.8rem',
                                color: '#9ca3af',
                                marginBottom: '1.25rem',
                            }}>
                                {job.dates}
                            </p>

                            <ul style={{
                                listStyle: 'none',
                                padding: 0,
                                margin: 0,
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '0.75rem',
                            }}>
                                {job.points.map((point, index) => (
                                    <li
                                        key={index}
                                        style={{
                                            fontSize: '0.85rem',
                                            lineHeight: 1.7,
                                            color: '#6b7280',
                                        }}
                                    >
                                        {point}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default Experience