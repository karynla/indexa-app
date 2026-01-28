// API Base URL
const BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:5000/api";

// Helper para fazer requisições com token
const fetchWithToken = async (url, options = {}) => {
  const token = localStorage.getItem("token");
  const headers = {
    "Content-Type": "application/json",
    ...options.headers,
  };

  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const response = await fetch(url, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.message || `Erro: ${response.status}`);
  }

  return response.json();
};

// ==================== AUTH API ====================
export const authAPI = {
  login: async (credentials) => {
    return fetchWithToken(`${BASE_URL}/auth/login`, {
      method: "POST",
      body: JSON.stringify(credentials),
    });
  },

  logout: () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  },

  requestPasswordReset: async ({ email }) => {
    return fetchWithToken(`${BASE_URL}/auth/request-password-reset`, {
      method: "POST",
      body: JSON.stringify({ email }),
    });
  },

  verifyResetCode: async ({ email, code }) => {
    return fetchWithToken(`${BASE_URL}/auth/verify-reset-code`, {
      method: "POST",
      body: JSON.stringify({ email, code }),
    });
  },

  resetPassword: async ({ email, code, newPassword }) => {
    return fetchWithToken(`${BASE_URL}/auth/reset-password`, {
      method: "POST",
      body: JSON.stringify({ email, code, newPassword }),
    });
  },

  getCurrentUser: async () => {
    return fetchWithToken(`${BASE_URL}/auth/me`);
  },
};

// ==================== PATIENTS API ====================
export const patientsAPI = {
  getAll: async () => {
    return fetchWithToken(`${BASE_URL}/patients`);
  },

  getById: async (id) => {
    return fetchWithToken(`${BASE_URL}/patients/${id}`);
  },

  create: async (patientData) => {
    return fetchWithToken(`${BASE_URL}/patients`, {
      method: "POST",
      body: JSON.stringify(patientData),
    });
  },

  update: async (id, patientData) => {
    return fetchWithToken(`${BASE_URL}/patients/${id}`, {
      method: "PUT",
      body: JSON.stringify(patientData),
    });
  },

  delete: async (id) => {
    return fetchWithToken(`${BASE_URL}/patients/${id}`, {
      method: "DELETE",
    });
  },

  search: async (query) => {
    return fetchWithToken(
      `${BASE_URL}/patients/search?q=${encodeURIComponent(query)}`,
    );
  },
};

// ==================== RECORDS API ====================
export const recordsAPI = {
  getAll: async () => {
    return fetchWithToken(`${BASE_URL}/records`);
  },

  getById: async (id) => {
    return fetchWithToken(`${BASE_URL}/records/${id}`);
  },

  getByPatientId: async (patientId) => {
    return fetchWithToken(`${BASE_URL}/records/patient/${patientId}`);
  },

  create: async (recordData) => {
    return fetchWithToken(`${BASE_URL}/records`, {
      method: "POST",
      body: JSON.stringify(recordData),
    });
  },

  update: async (id, recordData) => {
    return fetchWithToken(`${BASE_URL}/records/${id}`, {
      method: "PUT",
      body: JSON.stringify(recordData),
    });
  },

  delete: async (id) => {
    return fetchWithToken(`${BASE_URL}/records/${id}`, {
      method: "DELETE",
    });
  },

  export: async (id, format = "pdf") => {
    const token = localStorage.getItem("token");
    const url = `${BASE_URL}/records/${id}/export?format=${format}`;

    const response = await fetch(url, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      throw new Error("Erro ao exportar prontuário");
    }

    return response.blob();
  },
};

// ==================== UTILITIES ====================
export const isAuthenticated = () => {
  return !!localStorage.getItem("token");
};

export const getCurrentUser = () => {
  const userStr = localStorage.getItem("user");
  return userStr ? JSON.parse(userStr) : null;
};

export const getAuthHeader = () => {
  const token = localStorage.getItem("token");
  return token ? `Bearer ${token}` : "";
};
