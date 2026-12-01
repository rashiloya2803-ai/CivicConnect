
import { useEffect, useState } from "react";
import {
  MapContainer,
  TileLayer,
  CircleMarker,
  Popup,
} from "react-leaflet";

import "leaflet/dist/leaflet.css";

const API_URL = "http://https://civicconnect-backend-9h33.onrender.com//api/incidents/map-data";

function ComplaintMap({ department }) {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [category, setCategory] = useState("All");

  useEffect(() => {
    const fetchMapData = async () => {
      try {
        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error("Failed to load complaint locations");
        }

        const data = await response.json();
        setComplaints(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchMapData();
  }, []);

  const categories = [
    "All",
    "Roads",
    "Accidents",
    "Water Issues",
    "Electricity",
    "Cleanliness",
    "Other",
  ];

  // Filter by department when a department is provided.
  // Admin dashboard does not provide a department, so it sees all complaints.
  const departmentComplaints = department
    ? complaints.filter(
        (item) =>
          item.department?.trim().toLowerCase() ===
          department.trim().toLowerCase()
      )
    : complaints;

  // Apply category filter after department filter.
  const filteredComplaints =
    category === "All"
      ? departmentComplaints
      : departmentComplaints.filter(
          (item) => item.category === category
        );

  const getStatusColor = (status) => {
    switch (status) {
      case "Pending":
        return "#E53935";

      case "In Progress":
        return "#FBC02D";

      case "Resolved":
        return "#43A047";

      case "Rejected":
        return "#757575";

      default:
        return "#000000";
    }
  };

  if (loading) return <p>Loading complaint map...</p>;

  if (error) return <p>{error}</p>;

  return (
    <div style={{ width: "100%" }}>

      {/* Category Filter */}
    {!department && (
  <div style={{ marginBottom: "15px" }}>
    <label htmlFor="map-category">
      Filter by category:{" "}
    </label>
    <select
      id="map-category"
      value={category}
      onChange={(e) => setCategory(e.target.value)}
      style={{ padding: "8px" }}
    >
      {categories.map((item) => (
        <option key={item} value={item}>
          {item}
        </option>
      ))}
    </select>
  </div>
)}

      <p>
        Showing <strong>{filteredComplaints.length}</strong>{" "}
        complaints with GPS locations
      </p>

      {/* Status Colour Legend */}
      <div
        style={{
          display: "flex",
          gap: "20px",
          flexWrap: "wrap",
          marginBottom: "15px",
        }}
      >
        {[
          { label: "Pending", color: "#E53935" },
          { label: "In Progress", color: "#FBC02D" },
          { label: "Resolved", color: "#43A047" },
          { label: "Rejected", color: "#757575" },
        ].map((item) => (
          <div
            key={item.label}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "6px",
            }}
          >
            <span
              style={{
                width: "12px",
                height: "12px",
                borderRadius: "50%",
                backgroundColor: item.color,
                display: "inline-block",
              }}
            />
            {item.label}
          </div>
        ))}
      </div>

      {/* Complaint Map */}
      <MapContainer
  center={[20.5937, 78.9629]}
  zoom={5}
        style={{
          height: "500px",
          width: "100%",
          borderRadius: "12px",
        }}
      >
        <TileLayer
          attribution="&copy; OpenStreetMap contributors"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* Complaint Density Circles */}
        {filteredComplaints.map((item, index) => (
          <CircleMarker
            key={`density-${item._id || index}`}
            center={[
              Number(item.latitude),
              Number(item.longitude),
            ]}
            radius={24}
            pathOptions={{
              color: "transparent",
              fillColor: "#E53935",
              fillOpacity: 0.12,
              weight: 0,
            }}
          />
        ))}

        {/* Individual Complaint Markers */}
        {filteredComplaints.map((item, index) => (
          <CircleMarker
            key={item._id || index}
            center={[
              Number(item.latitude),
              Number(item.longitude),
            ]}
            radius={9}
            pathOptions={{
              color: getStatusColor(item.status),
              fillColor: getStatusColor(item.status),
              fillOpacity: 0.8,
              weight: 2,
            }}
          >
            <Popup>
              <strong>{item.category}</strong>
              <br />
              Status: {item.status}
              <br />
              Location: {item.location || "Not specified"}
            </Popup>
          </CircleMarker>
        ))}
      </MapContainer>
    </div>
  );
}

export default ComplaintMap;
