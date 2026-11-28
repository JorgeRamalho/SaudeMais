/**
 * @param {string} [baseUrl]
 * @returns {Promise<boolean>}
 */
export async function isPlatformApiHealthy(baseUrl = process.env.SAUDEMAIS_API_URL || "http://localhost:3000") {
  const normalized = baseUrl.replace(/\/$/, "");
  try {
    const response = await fetch(`${normalized}/api/v1/health`, {
      signal: AbortSignal.timeout(8_000),
    });
    return response.ok;
  } catch {
    return false;
  }
}