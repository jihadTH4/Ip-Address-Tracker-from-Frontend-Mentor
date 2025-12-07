import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import InfoDisplay from "./components/InfoDisplay";
import Map from "./components/Map";
import toast, { Toaster } from "react-hot-toast";

// Mock data for development or fallback
const MOCK_DATA = {
  ip: "192.212.174.101",
  location: {
    country: "US",
    region: "California",
    city: "Brooklyn",
    lat: 40.6501,
    lng: -73.94958,
    postalCode: "10001",
    timezone: "-05:00",
    geonameId: 5128581,
  },
  domains: ["ipify.org"],
  as: {
    asn: 7018,
    name: "AT&T Services, Inc.",
    route: "192.212.174.0/24",
    domain: "https://att.com",
    type: "isp",
  },
  isp: "SpaceX Starlink",
};

function App() {
  const [ipData, setIpData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchIpData = async (query = "") => {
    setLoading(true);
    setError(null);

    const apiKey = import.meta.env.VITE_IPIFY_API_KEY;

    // Determine if we should search by IP or Domain
    // Simple check: if it contains letters and dots, treat as domain, else IP (or empty for own IP)
    // The API handles 'ipAddress' and 'domain' parameters.

    let url = `https://geo.ipify.org/api/v2/country,city?apiKey=${apiKey}`;

    if (query) {
      const isDomain = /[a-zA-Z]/.test(query);
      if (isDomain) {
        url += `&domain=${query}`;
      } else {
        url += `&ipAddress=${query}`;
      }
    }

    try {
      if (!apiKey) {
        console.warn("No API Key provided. Using mock data.");
        // Simulate network delay
        await new Promise((resolve) => setTimeout(resolve, 500));
        setIpData(MOCK_DATA);
        setLoading(false);
        toast.success("Loaded mock data (No API Key)");
        return;
      }

      const response = await fetch(url);
      if (!response.ok) {
        throw new Error("Failed to fetch IP data");
      }
      const data = await response.json();
      setIpData(data);
      toast.success("Successfully found location!");
    } catch (err) {
      console.error(err);
      let errorMessage = err.message || "An error occurred";

      // Check for likely CORS/Ad-blocker issues
      if (
        errorMessage.includes("Failed to fetch") ||
        errorMessage.includes("NetworkError")
      ) {
        errorMessage =
          "Network Error: This is likely caused by an ad-blocker or privacy extension blocking the request to geo.ipify.org. Please try disabling it for this site.";
      }

      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchIpData();
  }, []);

  const handleSearch = (query) => {
    fetchIpData(query);
  };

  return (
    <div className="min-h-screen flex flex-col font-rubik relative">
      <Toaster position="top-center" reverseOrder={false} />
      <Header onSearch={handleSearch} />

      <InfoDisplay ipData={ipData} loading={loading} error={error} />

      {/* Only render map if we have location data */}
      {ipData && ipData.location && (
        <Map position={[ipData.location.lat, ipData.location.lng]} />
      )}
    </div>
  );
}

export default App;
