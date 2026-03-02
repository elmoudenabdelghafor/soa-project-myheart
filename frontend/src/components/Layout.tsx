import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';

const Layout = () => {
    return (
        <div style={{ display: 'flex', minHeight: '100vh', width: '100%' }}>
            <Sidebar />
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', backgroundColor: 'var(--bg-app)' }}>
                <header style={{
                    height: '72px',
                    borderBottom: '1px solid var(--border-color)',
                    display: 'flex',
                    alignItems: 'center',
                    padding: '0 2rem',
                    justifyContent: 'space-between',
                    backgroundColor: 'var(--bg-surface)'
                }}>
                    <div>
                        <h2 className="gradient-text">MyHeart System</h2>
                    </div>
                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                        <div style={{
                            width: '40px', height: '40px', borderRadius: '50%', backgroundColor: 'var(--color-primary-100)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-primary-600)',
                            fontWeight: 600
                        }}>
                            DR
                        </div>
                        <div>
                            <div style={{ fontWeight: 500 }}>Dr. Smith</div>
                            <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Cardiology</div>
                        </div>
                    </div>
                </header>

                <main style={{ padding: '2rem', flex: 1, overflowY: 'auto' }}>
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default Layout;
