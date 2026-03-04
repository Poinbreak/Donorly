import { useAuth } from '@/hooks/useAuth';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import DonationMap from '@/components/ui/DonationMap';
const Dashboard = () => {
    const { user } = useAuth();

    const getStatusVariant = (status) => {
        switch (status) {
            case 'AVAILABLE':
                return 'success';
            case 'COOLDOWN':
                return 'warning';
            default:
                return 'secondary';
        }
    };

    const getStatusText = (status) => {
        switch (status) {
            case 'AVAILABLE':
                return 'You are available to donate blood';
            case 'COOLDOWN':
                return 'You are in cooldown period';
            default:
                return 'You are currently unavailable';
        }
    };

    return (
        <div className="min-h-screen bg-background animate-fade-in">
            <div className="container mx-auto px-4 py-8">
                <div className="mb-8 animate-slide-up">
                    <h1 className="text-3xl font-bold text-foreground">
                        Welcome back, {user?.first_name && user?.last_name
                            ? `${user.first_name} ${user.last_name}`
                            : user?.username}!
                    </h1>
                    <p className="text-muted-foreground">Manage your donations and track your impact</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 animate-slide-up delay-100">
                    <Card>
                        <CardContent className="pt-6">
                            <div className="text-center">
                                <h3 className="text-3xl font-bold text-foreground">{user?.hemoglobin_points || 0}</h3>
                                <p className="text-muted-foreground">Hemoglobin Points</p>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardContent className="pt-6">
                            <div className="text-center">
                                <h3 className="text-3xl font-bold text-foreground">0</h3>
                                <p className="text-muted-foreground">Total Donations</p>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardContent className="pt-6">
                            <div className="text-center">
                                <h3 className="text-3xl font-bold text-foreground">0</h3>
                                <p className="text-muted-foreground">Lives Saved</p>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                <Card className="mb-8 animate-slide-up delay-200">
                    <CardHeader>
                        <CardTitle>Donation Status</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="flex items-center justify-between mb-4">
                            <p className="text-muted-foreground">Current Status:</p>
                            <Badge variant={getStatusVariant(user?.availability_status)}>
                                {user?.availability_status || 'UNAVAILABLE'}
                            </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-4">
                            {getStatusText(user?.availability_status)}
                        </p>
                        <Link to="/donate">
                            <Button>Manage Status</Button>
                        </Link>
                    </CardContent>
                </Card>
                <div className="mb-8 animate-slide-up delay-200">
                    <h2 className="text-2xl font-bold text-foreground mb-4">Nearby Donation Requests</h2>
                    <p className="text-muted-foreground mb-4">
                        {user?.blood_group
                            ? `Showing urgent requests optimized for your blood group (${user.blood_group}) near you.`
                            : `Showing urgent blood donation requests near you.`}
                    </p>
                    <DonationMap user={user} />
                </div>

                <div className="animate-slide-up delay-300">
                    <h2 className="text-2xl font-bold text-foreground mb-4">Quick Actions</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <Link to="/feed">
                            <Card className="hover:border-primary transition-colors cursor-pointer">
                                <CardContent className="pt-6 text-center">
                                    <h3 className="text-lg font-semibold text-foreground mb-2">View Feed</h3>
                                    <p className="text-sm text-muted-foreground">See community posts</p>
                                </CardContent>
                            </Card>
                        </Link>

                        <Link to="/create-post">
                            <Card className="hover:border-primary transition-colors cursor-pointer">
                                <CardContent className="pt-6 text-center">
                                    <h3 className="text-lg font-semibold text-foreground mb-2">Create Post</h3>
                                    <p className="text-sm text-muted-foreground">Share your story</p>
                                </CardContent>
                            </Card>
                        </Link>

                        <Link to="/profile">
                            <Card className="hover:border-primary transition-colors cursor-pointer">
                                <CardContent className="pt-6 text-center">
                                    <h3 className="text-lg font-semibold text-foreground mb-2">My Profile</h3>
                                    <p className="text-sm text-muted-foreground">View your details</p>
                                </CardContent>
                            </Card>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
