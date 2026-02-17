import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { authService } from '@/api/services/authService';
import { validation } from '@/utils/validation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const Register = () => {
    const [formData, setFormData] = useState({
        phone_number: '',
        username: '',
        email: '',
        password: '',
        blood_group: '',
    });
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [apiError, setApiError] = useState('');

    const navigate = useNavigate();

    const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    const validateForm = () => {
        const newErrors = {};

        if (!validation.isValidPhone(formData.phone_number)) {
            newErrors.phone_number = 'Please enter a valid 10-digit phone number';
        }

        if (!formData.username || formData.username.length < 3) {
            newErrors.username = 'Username must be at least 3 characters';
        }

        if (!validation.isValidEmail(formData.email)) {
            newErrors.email = 'Please enter a valid email address';
        }

        if (!validation.isValidPassword(formData.password)) {
            newErrors.password = 'Password must be at least 8 characters';
        }

        if (!formData.blood_group) {
            newErrors.blood_group = 'Please select your blood group';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setApiError('');

        if (!validateForm()) return;

        setLoading(true);
        try {
            await authService.register(formData);
            navigate('/verify-otp', { state: { phoneNumber: formData.phone_number } });
        } catch (error) {
            console.error('Registration error:', error);
            const data = error.response?.data;

            // Check for field-specific errors from backend (Django DRF format)
            if (data && typeof data === 'object' && !data.error) {
                const newErrors = {};
                let hasFieldErrors = false;

                Object.keys(data).forEach(key => {
                    // Check if the key corresponds to a form field
                    if (['phone_number', 'username', 'email', 'password', 'blood_group'].includes(key)) {
                        // DRF returns arrays of strings for errors
                        newErrors[key] = Array.isArray(data[key]) ? data[key][0] : data[key];
                        hasFieldErrors = true;
                    }
                });

                if (hasFieldErrors) {
                    setErrors(prev => ({ ...prev, ...newErrors }));
                    // Also show a generic message
                    setApiError('Please correct the errors below.');
                    return;
                }
            }

            setApiError(data?.error || 'Registration failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-background px-4 py-8">
            <Card className="w-full max-w-md">
                <CardHeader>
                    <CardTitle className="text-2xl">Create Account</CardTitle>
                    <CardDescription>Sign up to start donating and saving lives</CardDescription>
                </CardHeader>
                <CardContent>
                    {apiError && (
                        <div className="mb-4 p-3 rounded-md bg-destructive/10 border border-destructive text-destructive text-sm">
                            {apiError}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="phone_number">Phone Number *</Label>
                            <Input
                                id="phone_number"
                                name="phone_number"
                                type="tel"
                                value={formData.phone_number}
                                onChange={handleChange}
                                placeholder="10-digit phone number"
                            />
                            {errors.phone_number && (
                                <p className="text-sm text-destructive">{errors.phone_number}</p>
                            )}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="username">Username *</Label>
                            <Input
                                id="username"
                                name="username"
                                type="text"
                                value={formData.username}
                                onChange={handleChange}
                                placeholder="Choose a username"
                            />
                            {errors.username && (
                                <p className="text-sm text-destructive">{errors.username}</p>
                            )}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="email">Email *</Label>
                            <Input
                                id="email"
                                name="email"
                                type="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="your@email.com"
                            />
                            {errors.email && (
                                <p className="text-sm text-destructive">{errors.email}</p>
                            )}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="password">Password *</Label>
                            <Input
                                id="password"
                                name="password"
                                type="password"
                                value={formData.password}
                                onChange={handleChange}
                                placeholder="At least 8 characters"
                            />
                            {errors.password && (
                                <p className="text-sm text-destructive">{errors.password}</p>
                            )}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="blood_group">Blood Group *</Label>
                            <select
                                id="blood_group"
                                name="blood_group"
                                value={formData.blood_group}
                                onChange={handleChange}
                                className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                            >
                                <option value="">Select blood group</option>
                                {bloodGroups.map(group => (
                                    <option key={group} value={group}>{group}</option>
                                ))}
                            </select>
                            {errors.blood_group && (
                                <p className="text-sm text-destructive">{errors.blood_group}</p>
                            )}
                        </div>

                        <Button type="submit" className="w-full" disabled={loading}>
                            {loading ? 'Creating Account...' : 'Register'}
                        </Button>
                    </form>

                    <p className="mt-4 text-center text-sm text-muted-foreground">
                        Already have an account?{' '}
                        <Link to="/login" className="text-primary hover:underline">
                            Login here
                        </Link>
                    </p>
                </CardContent>
            </Card>
        </div>
    );
};

export default Register;
