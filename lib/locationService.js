const NOMINATIM_API = "https://nominatim.openstreetmap.org/search";

export async function getLocationSuggestions(searchQuery) {
  if (!searchQuery || searchQuery.length < 2) {
    return [];
  }

  try {
    const response = await fetch(
      `${NOMINATIM_API}?q=${encodeURIComponent(
        searchQuery,
      )}&format=json&limit=8&countrycodes=in`,
      {
        headers: {
          Accept: "application/json",
        },
      },
    );

    if (!response.ok) {
      console.error("Location API error:", response.statusText);
      return [];
    }

    const data = await response.json();

    const suggestions = data.map((result) => ({
      id: result.osm_id,
      name: result.name || "",
      displayName: result.display_name || "",
      latitude: parseFloat(result.lat),
      longitude: parseFloat(result.lon),
      type: result.type || "",
    }));

    return suggestions;
  } catch (error) {
    console.error("Error fetching location suggestions:", error);
    return [];
  }
}

export function formatLocation(location) {
  if (!location) return "";
  return location.name || location.displayName || "";
}
