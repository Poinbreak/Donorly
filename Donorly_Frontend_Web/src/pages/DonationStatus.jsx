import { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const DonationStatus = () => {
    const { user, updateUser } = useAuth();
    const [selectedStatus, setSelectedStatus] = useState(user?.availability_status || 'UNAVAILABLE');

    const handleStatusChange = (status) => {
        setSelectedStatus(status);
    };

    const handleSave = () => {
        updateUser({ ...user, availability_status: selectedStatus });
        alert('Status updated successfully!');
    };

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

    const statusOptions = [
        {
            value: 'AVAILABLE',
            title: 'Available',
            description: 'Ready to donate blood',
        },
        {
            value: 'COOLDOWN',
            title: 'Cooldown',
            description: 'Recently donated, in recovery period',
        },
        {
            value: 'UNAVAILABLE',
            title: 'Unavailable',
            description: 'Not available for donation',
        },
    ];

    return (
        <div className="min-h-screen bg-background">
            <div className="container mx-auto px-4 py-8 max-w-3xl">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-foreground mb-2">Manage Donation Status</h1>
                    <p className="text-muted-foreground">Update your availability for blood donation</p>
                </div>

                <Card className="mb-6">
                    <CardHeader>
                        <CardTitle>Current Status</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="flex justify-center py-4">
                            <Badge variant={getStatusVariant(user?.availability_status)} className="text-lg px-6 py-2">
                                {user?.availability_status || 'UNAVAILABLE'}
                            </Badge>
                        </div>
                    </CardContent>
                </Card>

                <Card className="mb-6">
                    <CardHeader>
                        <CardTitle>Select New Status</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-3">
                            {statusOptions.map((option) => (
                                <div
                                    key={option.value}
                                    onClick={() => handleStatusChange(option.value)}
                                    className={`flex items-start gap-4 p-4 rounded-lg border-2 cursor-pointer transition-all ${selectedStatus === option.value
                                        ? 'border-primary bg-primary/5'
                                        : 'border-border hover:border-primary/50'
                                        }`}
                                >
                                    <div className="flex-1">
                                        <h4 className="font-semibold text-foreground mb-1">{option.title}</h4>
                                        <p className="text-sm text-muted-foreground">{option.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <Button onClick={handleSave} className="w-full mt-6">
                            Save Status
                        </Button>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Donation Guidelines</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <ul className="space-y-2 text-muted-foreground">
                            <li className="flex items-start gap-2">
                                <span className="text-primary mt-1">•</span>
                                <span>Wait at least 56 days between whole blood donations</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="text-primary mt-1">•</span>
                                <span>Be in good health and feeling well</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="text-primary mt-1">•</span>
                                <span>Be at least 17 years old (16 with parental consent)</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="text-primary mt-1">•</span>
                                <span>Weigh at least 110 pounds</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="text-primary mt-1">•</span>
                                <span>Eat a healthy meal before donating</span>
                            </li>
                        </ul>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};

export default DonationStatus;
