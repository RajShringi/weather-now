export const fetchCities = async (city: string) => {
  try {
    const responses = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=5&language=en&format=json`
    );
    if (!responses.ok) throw new Error("Failed to fetch cities");
    return await responses.json();
  } catch (error) {
    throw new Error("Failed to fetch cities");
  }
};
