import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import DarkModeToggle from './DarkModeToggle';

const Navbar = () => {
    const { user, logout, isAuthenticated } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="border-b border-border bg-card transition-colors duration-300">
            <div className="container mx-auto px-4">
                <div className="flex h-16 items-center justify-between">
                    <Link to="/" className="text-2xl font-bold text-foreground">
                        Donorly
                    </Link>

                    {isAuthenticated ? (
                        <div className="flex items-center gap-6">
                            <Link to="/dashboard" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
                                Dashboard
                            </Link>
                            <Link to="/feed" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
                                Feed
                            </Link>
                            <Link to="/donate" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
                                Donate
                            </Link>
                            <Link to="/profile" className="text-sm font-medium">
                                <span className="inline-flex items-center rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                                    {user?.hemoglobin_points || 0} HP
                                </span>
                            </Link>
                            <DarkModeToggle />
                            <Button onClick={handleLogout} variant="outline" size="sm">
                                Logout
                            </Button>
                        </div>
                    ) : (
                        <div className="flex items-center gap-4">
                            <Link to="/login">
                                <Button variant="ghost">Login</Button>
                            </Link>
                            <Link to="/register">
                                <Button>Register</Button>
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
