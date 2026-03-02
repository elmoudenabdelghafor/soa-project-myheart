import { Users, Calendar, Activity, TrendingUp } from 'lucide-react';

const StatCard = ({ title, value, icon: Icon, trend, trendUp }: any) => (
    <div className="card interactive">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
            <div>
                <h3 style={{ fontSize: '0.875rem', color: 'var(--text-muted)', fontWeight: 500, marginBottom: '0.5rem' }}>
                    {title}
                </h3>
                <div style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--text-main)', lineHeight: 1 }}>
                    {value}
                </div>
            </div>
            <div style={{
                padding: '0.75rem',
                backgroundColor: 'var(--color-primary-50)',
                borderRadius: 'var(--radius-lg)',
                color: 'var(--color-primary-600)'
            }}>
                <Icon size={24} />
            </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem' }}>
            <span style={{
                display: 'flex', alignItems: 'center', gap: '0.25rem',
                color: trendUp ? 'var(--color-success)' : 'var(--color-danger)',
                fontWeight: 500
            }}>
                <TrendingUp size={16} />
                {trend}
            </span>
            <span style={{ color: 'var(--text-light)' }}>vs last week</span>
        </div>
    </div>
);

const Dashboard = () => {
    return (
        <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                <div>
                    <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Overview</h1>
                    <p style={{ color: 'var(--text-muted)' }}>Welcome back, Dr. Smith. Here is what's happening today.</p>
                </div>
                <button style={{
                    backgroundColor: 'var(--color-primary-600)',
                    color: 'white',
                    padding: '0.75rem 1.5rem',
                    borderRadius: 'var(--radius-md)',
                    fontWeight: 600,
                    boxShadow: 'var(--shadow-md)',
                    transition: 'transform var(--transition-fast)'
                }}>
                    New Appointment
                </button>
            </div>

            <div className="grid grid-cols-4">
                <StatCard title="Total Patients" value="1,284" icon={Users} trend="+12.5%" trendUp={true} />
                <StatCard title="Appointments Today" value="42" icon={Calendar} trend="+5.2%" trendUp={true} />
                <StatCard title="Lab Results Pending" value="18" icon={Activity} trend="-2.1%" trendUp={false} />
                <StatCard title="Active Prescriptions" value="843" icon={Activity} trend="+8.4%" trendUp={true} />
            </div>

            <div className="grid grid-cols-3">
                <div style={{ gridColumn: 'span 2' }}>
                    <div className="card" style={{ padding: '0', overflow: 'hidden' }}>
                        <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border-color)' }}>
                            <h3>Recent Appointments</h3>
                        </div>
                        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                            <thead>
                                <tr style={{ backgroundColor: 'var(--bg-surface-hover)', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
                                    <th style={{ padding: '1rem 1.5rem', fontWeight: 500 }}>Patient Name</th>
                                    <th style={{ padding: '1rem 1.5rem', fontWeight: 500 }}>Time</th>
                                    <th style={{ padding: '1rem 1.5rem', fontWeight: 500 }}>Type</th>
                                    <th style={{ padding: '1rem 1.5rem', fontWeight: 500 }}>Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {[
                                    { name: 'Sarah Jenkins', time: '09:00 AM', type: 'Checkup', status: 'Completed' },
                                    { name: 'Michael Chen', time: '10:30 AM', type: 'Cardiology', status: 'In Progress' },
                                    { name: 'Emma Watson', time: '11:45 AM', type: 'Lab Results', status: 'Waiting' },
                                    { name: 'James Rodriguez', time: '02:00 PM', type: 'Follow Up', status: 'Scheduled' },
                                ].map((apt, i) => (
                                    <tr key={i} style={{ borderBottom: '1px solid var(--border-color)' }}>
                                        <td style={{ padding: '1rem 1.5rem', fontWeight: 500 }}>{apt.name}</td>
                                        <td style={{ padding: '1rem 1.5rem', color: 'var(--text-muted)' }}>{apt.time}</td>
                                        <td style={{ padding: '1rem 1.5rem', color: 'var(--text-muted)' }}>{apt.type}</td>
                                        <td style={{ padding: '1rem 1.5rem' }}>
                                            <span style={{
                                                padding: '0.25rem 0.75rem',
                                                borderRadius: '9999px',
                                                fontSize: '0.75rem',
                                                fontWeight: 600,
                                                backgroundColor: apt.status === 'Completed' ? 'var(--color-success)' :
                                                    apt.status === 'In Progress' ? 'var(--color-primary-500)' :
                                                        apt.status === 'Waiting' ? 'var(--color-warning)' : 'var(--border-color)',
                                                color: ['Completed', 'Waiting', 'Scheduled'].includes(apt.status) ? 'black' : 'white',
                                            }}>
                                                {apt.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                <div>
                    <div className="card glass-panel" style={{ background: 'linear-gradient(135deg, var(--color-primary-600), var(--color-secondary-600))', color: 'white', border: 'none' }}>
                        <h3 style={{ color: 'white', marginBottom: '1.5rem' }}>System Alerts</h3>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <div style={{ backgroundColor: 'rgba(255,255,255,0.1)', padding: '1rem', borderRadius: 'var(--radius-md)' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                    <span style={{ fontWeight: 600 }}>Pharmacy Sync</span>
                                    <span style={{ fontSize: '0.875rem', opacity: 0.8 }}>Just now</span>
                                </div>
                                <p style={{ fontSize: '0.875rem', opacity: 0.9 }}>Medication catalog has been updated successfully.</p>
                            </div>

                            <div style={{ backgroundColor: 'rgba(255,255,255,0.1)', padding: '1rem', borderRadius: 'var(--radius-md)' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                    <span style={{ fontWeight: 600 }}>API Gateway</span>
                                    <span style={{ fontSize: '0.875rem', opacity: 0.8 }}>1h ago</span>
                                </div>
                                <p style={{ fontSize: '0.875rem', opacity: 0.9 }}>High traffic volume detected on Patient Service. Auto-scaling initiated.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
