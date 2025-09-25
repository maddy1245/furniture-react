import React, { useState } from "react";

const LocationFetcher = () => {
  const [location, setLocation] = useState({ latitude: null, longitude: null });
  const [error, setError] = useState(null);

  const getLocation = () => {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
    
        setLocation({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });
        setError(null);
      },
      (err) => {
        setError("Permission denied or location unavailable");
      }
    );
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      
            <h2 className="text-center " style={{fontWeight:'bolder'}}>Live Location</h2>
      <button onClick={getLocation} style={{ padding: "10px 20px", fontSize: "16px" }}>
        Get My Location
      </button>

      {location.latitude && location.longitude && (
        <div style={{ marginTop: "20px" }}>
          <p>📍 Latitude: {location.latitude}</p>
          <p>📍 Longitude: {location.longitude}</p>
        </div>
      )}

      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
};

export default LocationFetcher;