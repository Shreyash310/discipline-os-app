import { useEffect, useRef } from 'react'

export default function Modal({ isOpen, onClose, title, children, actions }) {
    const overlayRef = useRef(null)

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden'
        } else {
            document.body.style.overflow = ''
        }
        return () => { document.body.style.overflow = '' }
    }, [isOpen])

    if (!isOpen) return null

    return (
        <div
            ref={overlayRef}
            className="modal-overlay"
            onClick={e => e.target === overlayRef.current && onClose()}
            style={{
                position: 'fixed', inset: 0, zIndex: 1000,
                background: 'rgba(0,0,0,0.7)',
                backdropFilter: 'blur(8px)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                padding: 'var(--spacing-md)',
                animation: 'fadeIn 0.2s ease-out'
            }}
        >
            <div
                className="animate-scale-in"
                style={{
                    background: 'var(--bg-card)',
                    border: '1px solid var(--border-color)',
                    borderRadius: 'var(--border-radius-lg)',
                    padding: 'var(--spacing-xl)',
                    maxWidth: 440, width: '100%',
                    boxShadow: 'var(--shadow-lg)'
                }}
            >
                {title && (
                    <h3 style={{
                        fontSize: 'var(--font-size-xl)', fontWeight: 700,
                        marginBottom: 'var(--spacing-md)', color: 'var(--text-primary)'
                    }}>
                        {title}
                    </h3>
                )}
                <div style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                    {children}
                </div>
                {actions && (
                    <div style={{
                        display: 'flex', gap: 'var(--spacing-sm)',
                        marginTop: 'var(--spacing-lg)', justifyContent: 'flex-end'
                    }}>
                        {actions}
                    </div>
                )}
            </div>
        </div>
    )
}
