import { Navigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import CompleteProfile from '../pages/CompleteProfile';

const ProtectedRoute = ({ children }) => {
    const { isAuthenticated, loading, user } = useAuth();

    if (loading) {
        return (
            <div style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                height: '100vh'
            }}>
                Loading...
            </div>
        );
    }

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    // Check if profile is incomplete
    // We check for a key field like 'date_of_birth' or 'address'
    // Also need to allow access to /complete-profile even if incomplete
    const isProfileComplete = user?.date_of_birth && user?.address;

    // Get current path to avoid redirect loop
    const currentPath = window.location.pathname;

    if (!isProfileComplete && currentPath !== '/complete-profile') {
        return <Navigate to="/complete-profile" replace />;
    }

    return children;
};

export default ProtectedRoute;
