import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default marker icon issues with Webpack/Vite
delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
    iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Custom icon for the user
const userIcon = new L.Icon({
    iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
});

// Custom icon for donations
const donationIcon = new L.Icon({
    iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-green.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
});

// Component to dynamically pan to the user's location when updated
const RecenterAutomatically = ({ lat, lng }) => {
    const map = useMap();
    useEffect(() => {
        map.setView([lat, lng]);
    }, [lat, lng, map]);
    return null;
}

const DonationMap = ({ user }) => {
    const [userLocation, setUserLocation] = useState([20.5937, 78.9629]); // Default to central India
    const [donations, setDonations] = useState([]);
    const [hasLocation, setHasLocation] = useState(false);

    useEffect(() => {
        if ('geolocation' in navigator) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    const { latitude, longitude } = position.coords;
                    const newLocation = [latitude, longitude];
                    setUserLocation(newLocation);
                    setHasLocation(true);

                    const userBg = user?.blood_group || 'A+';
                    // Mock some nearby donations around the user's location based on their coords
                    const mockDonations = [
                        { id: 1, position: [latitude + 0.015, longitude + 0.01], status: `Urgent: ${userBg}`, required: true, name: "Sanjeev" },
                        { id: 2, position: [latitude - 0.01, longitude + 0.02], status: 'Pending: O-', required: true, name: "Srishanth" },
                        { id: 3, position: [latitude + 0.02, longitude - 0.015], status: 'Completed: B+', required: false, name: "Gughan" },
                        { id: 4, position: [latitude - 0.02, longitude - 0.01], status: `Urgent: ${userBg}`, required: true, name: "Sanjay" }
                    ];
                    setDonations(mockDonations);
                },
                (error) => {
                    console.error("Error accessing geolocation:", error);
                    const fallbackBg = user?.blood_group || 'A+';
                    // Use fallback coords mock data
                    setDonations([
                        { id: 1, position: [20.60, 78.97], status: `Urgent: ${fallbackBg}`, required: true },
                        { id: 2, position: [20.58, 78.98], status: 'Pending: O-', required: true }
                    ]);
                }
            );
        } else {
            console.log("Geolocation is not supported by your browser");
        }
    }, []);

    return (
        <div className="w-full h-[400px] md:h-[500px] rounded-xl overflow-hidden border shadow-sm z-0 relative">
            <MapContainer
                center={userLocation}
                zoom={hasLocation ? 13 : 5}
                style={{ height: '100%', width: '100%' }}
                scrollWheelZoom={false}
            >
                <TileLayer
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                />

                {hasLocation && (
                    <RecenterAutomatically lat={userLocation[0]} lng={userLocation[1]} />
                )}

                {hasLocation && (
                    <Marker position={userLocation} icon={userIcon}>
                        <Popup>
                            <strong>{user ? `${user.first_name || user.username || 'You'} (${user.blood_group || 'Unknown Group'})` : 'You are here'}</strong>
                        </Popup>
                    </Marker>
                )}

                {donations.map((donation) => (
                    <Marker key={donation.id} position={donation.position} icon={donation.required ? donationIcon : new L.Icon.Default()}>
                        <Popup>
                            {donation.name && <div className="font-bold text-primary mb-1">{donation.name}</div>}
                            <div className="font-semibold">{donation.status}</div>
                            {donation.required && <div className="text-sm text-red-600 mt-1">Donors required nearby!</div>}
                        </Popup>
                    </Marker>
                ))}
            </MapContainer>
        </div>
    );
};

export default DonationMap;
