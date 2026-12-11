const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080/api';

const apiCall = async (endpoint, method = 'GET', data = null) => {
  const config = {
    method,
    headers: {
      'Content-Type': 'application/json',
    },
  };

  if (data) {
    config.body = JSON.stringify(data);
  }

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, config);
    
    // Check if response is JSON or plain text
    const contentType = response.headers.get('content-type');
    let result;
    
    if (contentType && contentType.includes('application/json')) {
      result = await response.json();
    } else {
      // Handle plain text responses
      const text = await response.text();
      if (!response.ok) {
        throw new Error(text || 'An error occurred');
      }
      return { message: text };
    }
    
    if (!response.ok) {
      throw new Error(result.error || result.message || 'An error occurred');
    }
    
    return result;
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
};

export const authAPI = {
  login: (username, password) => apiCall('/auth/login', 'POST', { username, password }),
  signup: (username, password) => apiCall('/auth/signup', 'POST', { username, password }),
};

export const enrollmentAPI = {
  create: (enrollment) => apiCall('/enrollments', 'POST', enrollment),
  getAll: (username) => {
    const url = username ? `/enrollments?username=${encodeURIComponent(username)}` : '/enrollments';
    return apiCall(url, 'GET');
  },
};

export const documentAPI = {
  create: (document) => apiCall('/document-requests', 'POST', document),
  getAll: (username) => {
    const url = username ? `/document-requests?username=${encodeURIComponent(username)}` : '/document-requests';
    return apiCall(url, 'GET');
  },
};

export const careerAPI = {
  create: (request) => apiCall('/career-guidance', 'POST', request),
  getAll: (username) => {
    const url = username ? `/career-guidance?username=${encodeURIComponent(username)}` : '/career-guidance';
    return apiCall(url, 'GET');
  },
};

export const mentalHealthAPI = {
  create: (request) => apiCall('/mental-health-support', 'POST', request),
  getAll: (username) => {
    const url = username ? `/mental-health-support?username=${encodeURIComponent(username)}` : '/mental-health-support';
    return apiCall(url, 'GET');
  },
};

