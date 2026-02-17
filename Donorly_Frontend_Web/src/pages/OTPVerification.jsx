import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { authService } from '@/api/services/authService';
import { validation } from '@/utils/validation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const OTPVerification = () => {
    const location = useLocation();
    const phoneNumber = location.state?.phoneNumber || '';

    const [otp, setOtp] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [apiError, setApiError] = useState('');

    const navigate = useNavigate();

    const handleChange = (e) => {
        setOtp(e.target.value);
        setError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setApiError('');

        if (!validation.isValidOTP(otp)) {
            setError('Please enter a valid 6-digit OTP');
            return;
        }

        setLoading(true);
        try {
            await authService.verifyOTP(phoneNumber, otp);
            navigate('/login');
        } catch (error) {
            setApiError(error.response?.data?.error || 'OTP verification failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-background px-4">
            <Card className="w-full max-w-md">
                <CardHeader className="text-center">
                    <CardTitle className="text-2xl">Verify OTP</CardTitle>
                    <CardDescription>
                        Enter the 6-digit code sent to <strong>{phoneNumber}</strong>
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    {apiError && (
                        <div className="mb-4 p-3 rounded-md bg-destructive/10 border border-destructive text-destructive text-sm">
                            {apiError}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="otp">OTP Code</Label>
                            <Input
                                id="otp"
                                type="text"
                                value={otp}
                                onChange={handleChange}
                                placeholder="Enter 6-digit OTP"
                                maxLength={6}
                                className="text-center text-2xl tracking-widest"
                            />
                            {error && (
                                <p className="text-sm text-destructive">{error}</p>
                            )}
                        </div>

                        <Button type="submit" className="w-full" disabled={loading}>
                            {loading ? 'Verifying...' : 'Verify OTP'}
                        </Button>
                    </form>

                    <p className="mt-4 text-center text-sm text-muted-foreground">
                        Didn't receive the code?{' '}
                        <button className="text-primary hover:underline">Resend OTP</button>
                    </p>
                </CardContent>
            </Card>
        </div>
    );
};

export default OTPVerification;
