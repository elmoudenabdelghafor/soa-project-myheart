import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, Calendar, Activity, Pill, FlaskConical, CreditCard } from 'lucide-react';
import './Sidebar.css';

const navItems = [
    { path: '/', label: 'Overview', icon: LayoutDashboard },
    { path: '/patients', label: 'Patients', icon: Users },
    { path: '/appointments', label: 'Appointments', icon: Calendar },
    { path: '/records', label: 'Med Records', icon: Activity },
    { path: '/pharmacy', label: 'Pharmacy', icon: Pill },
    { path: '/laboratory', label: 'Laboratory', icon: FlaskConical },
    { path: '/billing', label: 'Billing', icon: CreditCard },
];

const Sidebar = () => {
    return (
        <aside className="sidebar">
            <div className="sidebar-header">
                <div className="logo-icon">
                    <Activity size={24} color="white" />
                </div>
                <h1>MyHeart</h1>
            </div>

            <nav className="sidebar-nav">
                {navItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                    >
                        <item.icon size={20} />
                        <span>{item.label}</span>
                    </NavLink>
                ))}
            </nav>

            <div className="sidebar-footer card">
                <h4>System Status</h4>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.5rem' }}>
                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--color-success)' }}></div>
                    <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>All Systems Online</span>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
