const API_BASE_URL = "https://api.open-meteo.com/v1";

const formatDate = (date) => date.toISOString().split("T")[0];

export const fetchCurrentWeather = async (lat, lon) => {
  try {
    const url = `${API_BASE_URL}/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&timezone=auto`;

    const response = await fetch(url);
    if (!response.ok) throw new Error("Failed to fetch weather");
    return await response.json();
  } catch (err) {
    console.error(err);
    return null;
  }
};

export const fetchFullWeather = async (lat, lon) => {
  try {
    const today = new Date();
    const pastDate = new Date();
    pastDate.setDate(today.getDate() - 7);
    const futureDate = new Date();
    futureDate.setDate(today.getDate() + 7);

    const url =
      `${API_BASE_URL}/forecast?latitude=${lat}&longitude=${lon}` +
      `&start_date=${formatDate(pastDate)}` +
      `&end_date=${formatDate(futureDate)}` +
      `&daily=weathercode,temperature_2m_max,temperature_2m_min` +
      `&current_weather=true` +
      `&timezone=auto`;

    const response = await fetch(url);
    if (!response.ok) throw new Error("Failed to fetch full weather");
    return await response.json();
  } catch (err) {
    console.error(err);
    return null;
  }
};
