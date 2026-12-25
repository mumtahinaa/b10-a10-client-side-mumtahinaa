const API_URL = "https://b10-a10-server-side-mumtahinaa.vercel.app";

// Pause for a given number of milliseconds
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Fetch JSON data and automatically retry if the server is waking up
export async function fetchData(path, options = {}) {
  const url = `${API_URL}${path}`;
  const method = options.method || "GET";
  const maxTries = method === "GET" ? 5 : 1;

  for (let attempt = 1; attempt <= maxTries; attempt++) {
    try {
      const res = await fetch(url, options);

      if (res.ok) {
        return await res.json();
      }
    } catch (error) {
      if (attempt === maxTries) {
        throw error;
      }
    }

    // Wait 1 second before trying again
    if (attempt < maxTries) {
      await wait(1000);
    }
  }

  throw new Error("Failed to load data from server");
}
