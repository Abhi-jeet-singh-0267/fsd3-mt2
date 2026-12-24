const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

async function request(path, options = {}) {
  const response = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers: { "Content-Type": "application/json", ...(options.headers || {}) }
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.message || "Request failed");
  return data;
}

export const getComplaints = (filters = {}) => {
  const params = new URLSearchParams();
  Object.entries(filters).forEach(([key, value]) => value && params.set(key, value));
  const query = params.toString();
  return request(`/complaints${query ? `?${query}` : ""}`);
};
export const getComplaint = (id) => request(`/complaints/${id}`);
export const createComplaint = (body) => request("/complaints", { method: "POST", body: JSON.stringify(body) });
export const updateComplaint = (id, body) => request(`/complaints/${id}`, { method: "PUT", body: JSON.stringify(body) });
export const deleteComplaint = (id) => request(`/complaints/${id}`, { method: "DELETE" });
export const getDashboard = () => request("/dashboard");
