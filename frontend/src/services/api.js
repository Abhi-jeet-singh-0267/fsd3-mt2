const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

// Get all complaints
export const getComplaints = async () => {
  const response = await fetch(`${API_URL}/complaints`);
  if (!response.ok) throw new Error("Failed to fetch complaints");
  return response.json();
};

// Get single complaint
export const getComplaintById = async (id) => {
  const response = await fetch(`${API_URL}/complaints/${id}`);
  if (!response.ok) throw new Error("Complaint not found");
  return response.json();
};

// Submit new complaint
export const createComplaint = async (complaintData) => {
  const response = await fetch(`${API_URL}/complaints`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(complaintData),
  });
  if (!response.ok) throw new Error("Failed to submit complaint");
  return response.json();
};

// Update complaint
export const updateComplaint = async (id, complaintData) => {
  const response = await fetch(`${API_URL}/complaints/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(complaintData),
  });
  if (!response.ok) throw new Error("Failed to update complaint");
  return response.json();
};

// Delete complaint
export const deleteComplaint = async (id) => {
  const response = await fetch(`${API_URL}/complaints/${id}`, {
    method: "DELETE",
  });
  if (!response.ok) throw new Error("Failed to delete complaint");
  return response.json();
};

// Get dashboard statistics
export const getDashboardStats = async () => {
  const response = await fetch(`${API_URL}/dashboard`);
  if (!response.ok) throw new Error("Failed to fetch dashboard statistics");
  return response.json();
};
