import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import DonationMap from '@/components/ui/DonationMap';

const Landing = () => {
    return (
        <div className="min-h-screen bg-background animate-fade-in">
            <div className="container mx-auto px-4 py-20">
                <div className="text-center mb-16 animate-slide-up">
                    <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-4">
                        Welcome to Donorly🩸
                    </h1>
                    <p className="text-2xl text-primary font-semibold mb-4">
                        A Social Blood Donation Platform
                    </p>
                    <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                        Connect with donors, save lives, and earn rewards for your contributions
                    </p>
                    <div className="flex gap-4 justify-center">
                        <Link to="/register">
                            <Button size="lg">Get Started</Button>
                        </Link>
                        <Link to="/login">
                            <Button variant="outline" size="lg">Login</Button>
                        </Link>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto animate-slide-up delay-100">
                    <Card className="text-center hover:border-primary transition-colors">
                        <CardContent className="pt-6">
                            <h3 className="text-xl font-semibold text-foreground mb-2">Easy Registration</h3>
                            <p className="text-muted-foreground">Quick OTP-based verification</p>
                        </CardContent>
                    </Card>

                    <Card className="text-center hover:border-primary transition-colors">
                        <CardContent className="pt-6">
                            <h3 className="text-xl font-semibold text-foreground mb-2">Track Donations</h3>
                            <p className="text-muted-foreground">Manage your donation history</p>
                        </CardContent>
                    </Card>

                    <Card className="text-center hover:border-primary transition-colors">
                        <CardContent className="pt-6">
                            <h3 className="text-xl font-semibold text-foreground mb-2">Earn Rewards</h3>
                            <p className="text-muted-foreground">Get Hemoglobin Points</p>
                        </CardContent>
                    </Card>
                </div>

            </div>
        </div>
    );
};

export default Landing;
