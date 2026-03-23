import { createContext, useContext, useState, useEffect } from "react";

const LocationContext = createContext(undefined);

const LOCATION_STORAGE_KEY = "delivery_location";

export const LocationProvider = ({ children }) => {
  const [location, setLocationState] = useState(null);
  const [isLocationDialogOpen, setIsLocationDialogOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Load saved location on mount
  useEffect(() => {
    const savedLocation = localStorage.getItem(LOCATION_STORAGE_KEY);

    if (savedLocation) {
      try {
        setLocationState(JSON.parse(savedLocation));
      } catch {
        localStorage.removeItem(LOCATION_STORAGE_KEY);
      }
    } else {
      setIsLocationDialogOpen(true);
    }
  }, []);

  const setLocation = (newLocation) => {
    setLocationState(newLocation);
    localStorage.setItem(LOCATION_STORAGE_KEY, JSON.stringify(newLocation));
  };

  const openLocationDialog = () => setIsLocationDialogOpen(true);
  const closeLocationDialog = () => setIsLocationDialogOpen(false);

  const reverseGeocode = async (lat, lon) => {
    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}&addressdetails=1`
      );

      const data = await response.json();
      const address = data.address || {};

      const area =
        address.suburb ||
        address.neighbourhood ||
        address.village ||
        address.town ||
        "";

      const city =
        address.city || address.state_district || address.state || "";

      const pincode = address.postcode || "";

      const fullAddress = [
        address.road,
        address.suburb || address.neighbourhood,
        address.city || address.town,
        address.state,
        address.postcode,
      ]
        .filter(Boolean)
        .join(", ");

      return {
        address:
          address.road ||
          (data.display_name && data.display_name.split(",")[0]) ||
          "Unknown Location",
        area,
        city,
        pincode,
        latitude: lat,
        longitude: lon,
        fullAddress: fullAddress || data.display_name,
      };
    } catch (error) {
      console.error("Reverse geocoding error:", error);

      return {
        address: "Location detected",
        area: "",
        city: "Unknown",
        pincode: "",
        latitude: lat,
        longitude: lon,
      };
    }
  };

  const detectLocation = async () => {
    if (!navigator.geolocation) {
      throw new Error("Geolocation is not supported by your browser");
    }

    setIsLoading(true);

    try {
      const position = await new Promise((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject, {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 300000,
        });
      });

      const { latitude, longitude } = position.coords;

      const locationData = await reverseGeocode(latitude, longitude);

      setLocation(locationData);
      closeLocationDialog();
    } catch (error) {
      console.error("Location detection error:", error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <LocationContext.Provider
      value={{
        location,
        setLocation,
        isLocationDialogOpen,
        openLocationDialog,
        closeLocationDialog,
        isLoading,
        detectLocation,
      }}
    >
      {children}
    </LocationContext.Provider>
  );
};

export const useLocation = () => {
  const context = useContext(LocationContext);

  if (!context) {
    throw new Error("useLocation must be used within a LocationProvider");
  }

  return context;
};