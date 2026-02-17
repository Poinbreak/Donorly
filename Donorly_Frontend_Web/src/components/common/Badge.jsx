import { Badge as ShadcnBadge } from '@/components/ui/badge';

const Badge = ({ status, ...props }) => {
    const getStatusVariant = (status) => {
        switch (status) {
            case 'AVAILABLE':
                return 'success';
            case 'COOLDOWN':
                return 'warning';
            case 'UNAVAILABLE':
                return 'secondary';
            default:
                return 'secondary';
        }
    };

    const getStatusText = (status) => {
        switch (status) {
            case 'AVAILABLE':
                return 'Available';
            case 'COOLDOWN':
                return 'Cooldown';
            case 'UNAVAILABLE':
                return 'Unavailable';
            default:
                return status;
        }
    };

    return (
        <ShadcnBadge variant={getStatusVariant(status)} {...props}>
            {getStatusText(status)}
        </ShadcnBadge>
    );
};

export default Badge;
