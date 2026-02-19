export default function WeeklyChart({ data }) {
    const maxMinutes = Math.max(...data.map(d => d.focusMinutes), 1)

    return (
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8, height: 140, padding: '0 4px' }}>
            {data.map((d, i) => {
                const checkinHeight = d.checkedIn ? 100 : 0
                const focusHeight = (d.focusMinutes / maxMinutes) * 100

                return (
                    <div key={i} style={{
                        flex: 1, display: 'flex', flexDirection: 'column',
                        alignItems: 'center', gap: 6
                    }}>
                        <div style={{
                            width: '100%', maxWidth: 36, position: 'relative',
                            display: 'flex', flexDirection: 'column', alignItems: 'center',
                            gap: 2, height: 108, justifyContent: 'flex-end'
                        }}>
                            {/* Focus bar */}
                            {d.focusMinutes > 0 && (
                                <div
                                    style={{
                                        width: '60%', borderRadius: 4,
                                        background: 'var(--accent-tertiary)',
                                        height: `${Math.max(focusHeight * 0.6, 4)}%`,
                                        transition: 'height 0.5s ease',
                                        opacity: 0.7
                                    }}
                                    title={`${d.focusMinutes}m focus`}
                                />
                            )}
                            {/* Check-in dot */}
                            <div style={{
                                width: 10, height: 10, borderRadius: '50%',
                                background: d.checkedIn ? 'var(--accent-secondary)' : 'var(--bg-elevated)',
                                border: d.checkedIn ? 'none' : '1px solid var(--border-color)',
                                boxShadow: d.checkedIn ? 'var(--shadow-glow-success)' : 'none',
                                transition: 'all 0.3s ease',
                                flexShrink: 0
                            }} />
                        </div>
                        <span style={{
                            fontSize: 'var(--font-size-xs)',
                            color: d.checkedIn ? 'var(--text-primary)' : 'var(--text-muted)',
                            fontWeight: d.checkedIn ? 600 : 400
                        }}>
                            {d.day}
                        </span>
                    </div>
                )
            })}
        </div>
    )
}
