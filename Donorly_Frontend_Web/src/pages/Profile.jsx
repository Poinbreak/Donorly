import { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { authService } from '@/api/services/authService';
import { donationService } from '@/api/services/donationService';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

const Profile = () => {
    const { user, updateUser } = useAuth();
    const [donations, setDonations] = useState([]);
    const [stats, setStats] = useState({
        totalDonations: 0,
        livesSaved: 0,
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProfileData = async () => {
            try {
                const [profileRes, donationsRes] = await Promise.all([
                    authService.getProfile(),
                    donationService.getDonations()
                ]);

                updateUser(profileRes);
                setDonations(donationsRes);

                const completedDonations = donationsRes.filter(d => d.status === 'COMPLETED').length;
                setStats({
                    totalDonations: completedDonations,
                    livesSaved: completedDonations * 3 // Estimate: 1 donation saves up to 3 lives
                });
            } catch (error) {
                console.error('Failed to fetch profile data:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchProfileData();
    }, []);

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

    return (
        <div className="min-h-screen bg-background animate-fade-in">
            <div className="container mx-auto px-4 py-8 max-w-4xl">
                <div className="space-y-6">
                    <Card>
                        <CardContent className="pt-6">
                            <div className="flex items-center gap-6 mb-6 pb-6 border-b border-border">
                                <Avatar className="h-24 w-24">
                                    <AvatarFallback className="bg-primary text-primary-foreground text-3xl">
                                        {user?.username?.[0]?.toUpperCase() || 'U'}
                                    </AvatarFallback>
                                </Avatar>
                                <div className="flex-1">
                                    <h1 className="text-2xl font-bold text-foreground mb-2">
                                        {user?.first_name && user?.last_name
                                            ? `${user.first_name} ${user.last_name}`
                                            : user?.username}
                                    </h1>
                                    <p className="text-muted-foreground">{user?.email}</p>
                                    <p className="text-muted-foreground">{user?.phone_number}</p>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <div className="flex justify-between items-center py-3">
                                    <span className="font-semibold text-muted-foreground">Blood Group:</span>
                                    <span className="text-foreground">{user?.blood_group || 'Not set'}</span>
                                </div>

                                <div className="flex justify-between items-center py-3">
                                    <span className="font-semibold text-muted-foreground">Availability Status:</span>
                                    <Badge variant={getStatusVariant(user?.availability_status)}>
                                        {user?.availability_status || 'UNAVAILABLE'}
                                    </Badge>
                                </div>

                                <div className="flex justify-between items-center py-3">
                                    <span className="font-semibold text-muted-foreground">Hemoglobin Points:</span>
                                    <Badge variant="default" className="text-base px-4 py-1 animate-pulse-medical">
                                        {user?.hemoglobin_points || 0} HP
                                    </Badge>
                                </div>

                                <div className="flex justify-between items-center py-3">
                                    <span className="font-semibold text-muted-foreground">Mobile Verified:</span>
                                    <span className="text-foreground">
                                        {user?.is_mobile_verified ? 'Yes' : 'No'}
                                    </span>
                                </div>

                                <div className="border-t border-border my-4 pt-4">
                                    <h3 className="text-lg font-semibold mb-4 text-foreground">Personal Details</h3>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div className="flex justify-between items-center py-2">
                                            <span className="font-semibold text-muted-foreground">Gender:</span>
                                            <span className="text-foreground capitalize">{user?.gender?.toLowerCase() || 'Not set'}</span>
                                        </div>

                                        <div className="flex justify-between items-center py-2">
                                            <span className="font-semibold text-muted-foreground">Date of Birth:</span>
                                            <span className="text-foreground">{user?.date_of_birth || 'Not set'}</span>
                                        </div>
                                    </div>

                                    <div className="mt-4">
                                        <span className="font-semibold text-muted-foreground block mb-1">Address:</span>
                                        <p className="text-foreground">
                                            {user?.address ? (
                                                <>
                                                    {user.address}<br />
                                                    {user.city}, {user.state} - {user.pincode}
                                                </>
                                            ) : 'Not set'}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Your Impact</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                <div className="text-center">
                                    <h3 className="text-3xl font-bold text-foreground mb-2">{stats.totalDonations}</h3>
                                    <p className="text-muted-foreground">Total Donations</p>
                                </div>
                                <div className="text-center">
                                    <h3 className="text-3xl font-bold text-foreground mb-2">{stats.livesSaved}</h3>
                                    <p className="text-muted-foreground">Lives Saved</p>
                                </div>
                                <div className="text-center">
                                    <h3 className="text-3xl font-bold text-foreground mb-2">{user?.hemoglobin_points || 0}</h3>
                                    <p className="text-muted-foreground">Points Earned</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default Profile;
