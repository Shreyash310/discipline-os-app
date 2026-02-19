import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import Navbar from '../components/Navbar'
import Modal from '../components/Modal'
import {
    Settings as SettingsIcon, Lock, Shield, Trash2, AlertCircle,
    Check, ShieldOff, Cigarette, Smartphone, Dumbbell, Brain, ChevronRight,
    Sun, Moon, Download
} from 'lucide-react'

const pathIcons = {
    'quit-porn': { icon: ShieldOff, color: '#ef4444', label: 'Quit Porn' },
    'quit-smoking': { icon: Cigarette, color: '#f59e0b', label: 'Quit Smoking' },
    'stop-social-media': { icon: Smartphone, color: '#3b82f6', label: 'Stop Social Media' },
    'build-discipline': { icon: Dumbbell, color: '#7c3aed', label: 'Build Discipline' },
    'focus-deep-work': { icon: Brain, color: '#06d6a0', label: 'Focus & Deep Work' }
}

export default function SettingsPage() {
    const navigate = useNavigate()
    const { user, changePassword, updateUser, deleteAccount, theme, toggleTheme, exportUserData } = useAuth()

    const [currentPassword, setCurrentPassword] = useState('')
    const [newPassword, setNewPassword] = useState('')
    const [confirmNewPassword, setConfirmNewPassword] = useState('')
    const [passwordMsg, setPasswordMsg] = useState({ type: '', text: '' })

    const [selectedPaths, setSelectedPaths] = useState(user?.paths || [])
    const [pathsSaved, setPathsSaved] = useState(false)

    const [deleteModal, setDeleteModal] = useState(false)
    const [deleteConfirm, setDeleteConfirm] = useState('')

    const [exportCopied, setExportCopied] = useState(false)

    function handleChangePassword(e) {
        e.preventDefault()
        setPasswordMsg({ type: '', text: '' })
        if (!currentPassword || !newPassword) {
            setPasswordMsg({ type: 'error', text: 'Please fill in all fields' }); return
        }
        if (newPassword.length < 8) {
            setPasswordMsg({ type: 'error', text: 'New password must be at least 8 characters' }); return
        }
        if (newPassword !== confirmNewPassword) {
            setPasswordMsg({ type: 'error', text: 'Passwords do not match' }); return
        }
        const result = changePassword(currentPassword, newPassword)
        if (!result.success) {
            setPasswordMsg({ type: 'error', text: result.error })
        } else {
            setPasswordMsg({ type: 'success', text: 'Password updated successfully' })
            setCurrentPassword(''); setNewPassword(''); setConfirmNewPassword('')
        }
    }

    function togglePath(id) {
        setPathsSaved(false)
        setSelectedPaths(prev => prev.includes(id) ? prev.filter(p => p !== id) : [...prev, id])
    }

    function savePaths() {
        if (selectedPaths.length === 0) return
        updateUser({ paths: selectedPaths })
        setPathsSaved(true)
        setTimeout(() => setPathsSaved(false), 2000)
    }

    function handleExport() {
        const data = exportUserData()
        const blob = new Blob([data], { type: 'application/json' })
        const url = URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = `disciplineos_data_${new Date().toISOString().split('T')[0]}.json`
        a.click()
        URL.revokeObjectURL(url)
        setExportCopied(true)
        setTimeout(() => setExportCopied(false), 2000)
    }

    function handleDeleteAccount() {
        if (deleteConfirm !== 'DELETE') return
        deleteAccount()
        navigate('/')
    }

    return (
        <>
            <Navbar />
            <main className="page-enter" style={{
                marginLeft: 'var(--sidebar-width)',
                padding: 'var(--spacing-2xl)',
                minHeight: '100vh'
            }}>
                <div style={{ maxWidth: 640 }}>
                    <div style={{ marginBottom: 'var(--spacing-2xl)' }}>
                        <h1 style={{
                            fontSize: 'var(--font-size-3xl)', fontWeight: 800,
                            marginBottom: 'var(--spacing-xs)',
                            display: 'flex', alignItems: 'center', gap: 'var(--spacing-sm)'
                        }}>
                            <SettingsIcon size={28} /> Settings
                        </h1>
                        <p style={{ color: 'var(--text-secondary)' }}>
                            Manage your account, preferences, and data
                        </p>
                    </div>

                    {/* Account Info */}
                    <div className="card" style={{ marginBottom: 'var(--spacing-lg)' }}>
                        <h3 style={{ fontWeight: 700, marginBottom: 'var(--spacing-md)', display: 'flex', alignItems: 'center', gap: 8 }}>
                            <Shield size={18} color="var(--accent-primary)" /> Account
                        </h3>
                        <div style={{
                            padding: 'var(--spacing-md)', background: 'var(--bg-primary)', borderRadius: 'var(--border-radius)',
                            display: 'flex', alignItems: 'center', justifyContent: 'space-between'
                        }}>
                            <div>
                                <div style={{ fontSize: 'var(--font-size-sm)', color: 'var(--text-muted)', marginBottom: 2 }}>Email</div>
                                <div style={{ fontWeight: 600 }}>{user?.email}</div>
                            </div>
                            <div style={{
                                padding: '4px 10px', borderRadius: 6,
                                background: 'rgba(6, 214, 160, 0.15)',
                                color: 'var(--accent-secondary)',
                                fontSize: 'var(--font-size-xs)', fontWeight: 600
                            }}>Active</div>
                        </div>
                    </div>

                    {/* Appearance */}
                    <div className="card" style={{ marginBottom: 'var(--spacing-lg)' }}>
                        <h3 style={{ fontWeight: 700, marginBottom: 'var(--spacing-md)', display: 'flex', alignItems: 'center', gap: 8 }}>
                            {theme === 'dark' ? <Moon size={18} color="var(--accent-primary)" /> : <Sun size={18} color="var(--accent-warning)" />}
                            Appearance
                        </h3>
                        <div style={{
                            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                            padding: 'var(--spacing-md)', background: 'var(--bg-primary)', borderRadius: 'var(--border-radius)'
                        }}>
                            <div>
                                <div style={{ fontWeight: 600, marginBottom: 2 }}>Theme</div>
                                <div style={{ fontSize: 'var(--font-size-sm)', color: 'var(--text-muted)' }}>
                                    Currently: {theme === 'dark' ? 'Dark mode' : 'Light mode'}
                                </div>
                            </div>
                            <button
                                onClick={toggleTheme}
                                style={{
                                    width: 56, height: 30, borderRadius: 15,
                                    background: theme === 'dark' ? 'var(--accent-primary)' : 'var(--bg-elevated)',
                                    position: 'relative', border: 'none', cursor: 'pointer',
                                    transition: 'all var(--transition-fast)'
                                }}
                            >
                                <div style={{
                                    width: 24, height: 24, borderRadius: '50%',
                                    background: 'white', position: 'absolute', top: 3,
                                    left: theme === 'dark' ? 29 : 3,
                                    transition: 'left var(--transition-fast)',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center'
                                }}>
                                    {theme === 'dark' ? <Moon size={12} color="#7c3aed" /> : <Sun size={12} color="#f59e0b" />}
                                </div>
                            </button>
                        </div>
                    </div>

                    {/* Change Password */}
                    <div className="card" style={{ marginBottom: 'var(--spacing-lg)' }}>
                        <h3 style={{ fontWeight: 700, marginBottom: 'var(--spacing-lg)', display: 'flex', alignItems: 'center', gap: 8 }}>
                            <Lock size={18} color="var(--accent-primary)" /> Change Password
                        </h3>
                        <form onSubmit={handleChangePassword} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-md)' }}>
                            <div className="form-group">
                                <label className="form-label">Current Password</label>
                                <input type="password" className="form-input" value={currentPassword}
                                    onChange={e => setCurrentPassword(e.target.value)}
                                    placeholder="Enter current password" style={{ width: '100%' }} />
                            </div>
                            <div className="form-group">
                                <label className="form-label">New Password</label>
                                <input type="password" className="form-input" value={newPassword}
                                    onChange={e => setNewPassword(e.target.value)}
                                    placeholder="Min 8 characters" style={{ width: '100%' }} />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Confirm New Password</label>
                                <input type="password" className="form-input" value={confirmNewPassword}
                                    onChange={e => setConfirmNewPassword(e.target.value)}
                                    placeholder="Re-enter new password" style={{ width: '100%' }} />
                            </div>
                            {passwordMsg.text && (
                                <div style={{
                                    padding: 12, borderRadius: 'var(--border-radius)',
                                    background: passwordMsg.type === 'error' ? 'rgba(239, 68, 68, 0.1)' : 'rgba(6, 214, 160, 0.1)',
                                    border: `1px solid ${passwordMsg.type === 'error' ? 'rgba(239, 68, 68, 0.3)' : 'rgba(6, 214, 160, 0.3)'}`,
                                    color: passwordMsg.type === 'error' ? 'var(--accent-danger)' : 'var(--accent-secondary)',
                                    fontSize: 'var(--font-size-sm)', display: 'flex', alignItems: 'center', gap: 8
                                }}>
                                    {passwordMsg.type === 'error' ? <AlertCircle size={16} /> : <Check size={16} />} {passwordMsg.text}
                                </div>
                            )}
                            <button type="submit" className="btn btn-primary btn-sm" style={{ alignSelf: 'flex-start' }}>
                                Update Password
                            </button>
                        </form>
                    </div>

                    {/* Transformation Paths */}
                    <div className="card" style={{ marginBottom: 'var(--spacing-lg)' }}>
                        <h3 style={{ fontWeight: 700, marginBottom: 'var(--spacing-lg)', display: 'flex', alignItems: 'center', gap: 8 }}>
                            <ChevronRight size={18} color="var(--accent-primary)" /> Transformation Paths
                        </h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-sm)' }}>
                            {Object.entries(pathIcons).map(([id, p]) => {
                                const Icon = p.icon
                                const isSelected = selectedPaths.includes(id)
                                return (
                                    <button key={id} onClick={() => togglePath(id)} style={{
                                        display: 'flex', alignItems: 'center', gap: 'var(--spacing-md)',
                                        padding: '12px var(--spacing-md)', borderRadius: 'var(--border-radius)',
                                        background: isSelected ? `${p.color}10` : 'var(--bg-primary)',
                                        border: `1px solid ${isSelected ? `${p.color}40` : 'var(--border-color)'}`,
                                        cursor: 'pointer', color: 'var(--text-primary)',
                                        transition: 'all var(--transition-fast)'
                                    }}>
                                        <Icon size={20} color={p.color} />
                                        <span style={{ flex: 1, textAlign: 'left', fontWeight: 500 }}>{p.label}</span>
                                        <div style={{
                                            width: 22, height: 22, borderRadius: 6,
                                            border: isSelected ? 'none' : '2px solid var(--border-color)',
                                            background: isSelected ? p.color : 'transparent',
                                            display: 'flex', alignItems: 'center', justifyContent: 'center'
                                        }}>
                                            {isSelected && <Check size={14} color="white" />}
                                        </div>
                                    </button>
                                )
                            })}
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-sm)', marginTop: 'var(--spacing-md)' }}>
                            <button className="btn btn-primary btn-sm" onClick={savePaths} disabled={selectedPaths.length === 0}>
                                Save Paths
                            </button>
                            {pathsSaved && (
                                <span style={{ color: 'var(--accent-secondary)', fontSize: 'var(--font-size-sm)', display: 'flex', alignItems: 'center', gap: 4 }}>
                                    <Check size={16} /> Saved
                                </span>
                            )}
                        </div>
                    </div>

                    {/* Export Data */}
                    <div className="card" style={{ marginBottom: 'var(--spacing-lg)' }}>
                        <h3 style={{ fontWeight: 700, marginBottom: 'var(--spacing-sm)', display: 'flex', alignItems: 'center', gap: 8 }}>
                            <Download size={18} color="var(--accent-primary)" /> Export Data
                        </h3>
                        <p style={{ color: 'var(--text-muted)', fontSize: 'var(--font-size-sm)', marginBottom: 'var(--spacing-md)' }}>
                            Download all your data as JSON — check-ins, focus sessions, journal entries, and goals.
                        </p>
                        <button className="btn btn-secondary btn-sm" onClick={handleExport}>
                            <Download size={16} />
                            {exportCopied ? 'Downloaded!' : 'Download Data'}
                        </button>
                    </div>

                    {/* Danger Zone */}
                    <div className="card" style={{ borderColor: 'rgba(239, 68, 68, 0.2)' }}>
                        <h3 style={{
                            fontWeight: 700, marginBottom: 'var(--spacing-sm)',
                            color: 'var(--accent-danger)', display: 'flex', alignItems: 'center', gap: 8
                        }}>
                            <Trash2 size={18} /> Danger Zone
                        </h3>
                        <p style={{ color: 'var(--text-muted)', fontSize: 'var(--font-size-sm)', marginBottom: 'var(--spacing-md)' }}>
                            Permanently delete your account and all data. This action cannot be undone.
                        </p>
                        <button className="btn btn-danger btn-sm" onClick={() => setDeleteModal(true)}>
                            Delete Account
                        </button>
                    </div>
                </div>
            </main>

            {/* Delete Confirmation Modal */}
            <Modal
                isOpen={deleteModal}
                onClose={() => { setDeleteModal(false); setDeleteConfirm('') }}
                title="Delete Account?"
                actions={<>
                    <button className="btn btn-secondary btn-sm" onClick={() => { setDeleteModal(false); setDeleteConfirm('') }}>Cancel</button>
                    <button className="btn btn-danger btn-sm" onClick={handleDeleteAccount} disabled={deleteConfirm !== 'DELETE'}>Delete Forever</button>
                </>}
            >
                <p style={{ marginBottom: 'var(--spacing-md)' }}>
                    This will permanently delete your account, streaks, and all progress. This cannot be undone.
                </p>
                <div className="form-group">
                    <label className="form-label">Type "DELETE" to confirm</label>
                    <input type="text" className="form-input" value={deleteConfirm}
                        onChange={e => setDeleteConfirm(e.target.value)} placeholder="DELETE" style={{ width: '100%' }} />
                </div>
            </Modal>

            <style>{`
        @media (max-width: 768px) {
          main { margin-left: 0 !important; padding: var(--spacing-lg) var(--spacing-md) !important;
            padding-top: calc(var(--navbar-height) + var(--spacing-md)) !important;
            padding-bottom: calc(var(--bottom-nav-height) + var(--spacing-md)) !important; }
        }
      `}</style>
        </>
    )
}
