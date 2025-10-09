import { API_BASE_URL, API_ENDPOINTS } from '@/config/api';

// API service for backend communication
export class ApiService {
  private static baseURL = API_BASE_URL;

  // Generic request method
  private static async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${this.baseURL}${endpoint}`;
    
    const config: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    // Add authorization header if token exists
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers = {
        ...config.headers,
        'Authorization': `Bearer ${token}`,
      };
    }

    try {
      const response = await fetch(url, config);
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  // Auth endpoints
  static async login(email: string, password: string) {
    return this.request(API_ENDPOINTS.LOGIN.replace(API_BASE_URL, ''), {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  }

  static async register(userData: {
    name: string;
    email: string;
    password: string;
    role: 'alumni' | 'student';
    batch?: string;
    department?: string;
    currentJob?: string;
  }) {
    return this.request(API_ENDPOINTS.REGISTER.replace(API_BASE_URL, ''), {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  }

  static async logout() {
    return this.request(API_ENDPOINTS.LOGOUT.replace(API_BASE_URL, ''), {
      method: 'POST',
    });
  }

  static async verifyToken(token: string) {
    return this.request(API_ENDPOINTS.VERIFY_TOKEN.replace(API_BASE_URL, ''), {
      method: 'POST',
      body: JSON.stringify({ token }),
    });
  }

  // User endpoints
  static async getUsers() {
    return this.request(API_ENDPOINTS.USERS.replace(API_BASE_URL, ''));
  }

  static async getUserProfile() {
    return this.request(API_ENDPOINTS.PROFILE.replace(API_BASE_URL, ''));
  }

  static async updateUserProfile(profileData: any) {
    return this.request(API_ENDPOINTS.PROFILE.replace(API_BASE_URL, ''), {
      method: 'PUT',
      body: JSON.stringify(profileData),
    });
  }

  // Events endpoints
  static async getEvents() {
    return this.request(API_ENDPOINTS.EVENTS.replace(API_BASE_URL, ''));
  }

  static async createEvent(eventData: any) {
    return this.request(API_ENDPOINTS.EVENTS.replace(API_BASE_URL, ''), {
      method: 'POST',
      body: JSON.stringify(eventData),
    });
  }

  static async updateEvent(eventId: string, eventData: any) {
    return this.request(`${API_ENDPOINTS.EVENTS.replace(API_BASE_URL, '')}/${eventId}`, {
      method: 'PUT',
      body: JSON.stringify(eventData),
    });
  }

  static async deleteEvent(eventId: string) {
    return this.request(`${API_ENDPOINTS.EVENTS.replace(API_BASE_URL, '')}/${eventId}`, {
      method: 'DELETE',
    });
  }

  // Jobs endpoints
  static async getJobs() {
    return this.request(API_ENDPOINTS.JOBS.replace(API_BASE_URL, ''));
  }

  static async createJob(jobData: any) {
    return this.request(API_ENDPOINTS.JOBS.replace(API_BASE_URL, ''), {
      method: 'POST',
      body: JSON.stringify(jobData),
    });
  }

  static async updateJob(jobId: string, jobData: any) {
    return this.request(`${API_ENDPOINTS.JOBS.replace(API_BASE_URL, '')}/${jobId}`, {
      method: 'PUT',
      body: JSON.stringify(jobData),
    });
  }

  static async deleteJob(jobId: string) {
    return this.request(`${API_ENDPOINTS.JOBS.replace(API_BASE_URL, '')}/${jobId}`, {
      method: 'DELETE',
    });
  }

  // Mentorship endpoints
  static async getMentorshipRequests() {
    return this.request(API_ENDPOINTS.MENTORSHIP.replace(API_BASE_URL, ''));
  }

  static async createMentorshipRequest(requestData: any) {
    return this.request(API_ENDPOINTS.MENTORSHIP.replace(API_BASE_URL, ''), {
      method: 'POST',
      body: JSON.stringify(requestData),
    });
  }

  static async updateMentorshipRequest(requestId: string, requestData: any) {
    return this.request(`${API_ENDPOINTS.MENTORSHIP.replace(API_BASE_URL, '')}/${requestId}`, {
      method: 'PUT',
      body: JSON.stringify(requestData),
    });
  }

  // Alumni endpoints
  static async getAlumni() {
    return this.request(API_ENDPOINTS.ALUMNI.replace(API_BASE_URL, ''));
  }

  static async getAlumniById(alumniId: string) {
    return this.request(`${API_ENDPOINTS.ALUMNI.replace(API_BASE_URL, '')}/${alumniId}`);
  }

  // Feed endpoints
  static async getFeed() {
    return this.request(API_ENDPOINTS.FEED.replace(API_BASE_URL, ''));
  }

  static async createPost(postData: any) {
    return this.request(API_ENDPOINTS.FEED.replace(API_BASE_URL, ''), {
      method: 'POST',
      body: JSON.stringify(postData),
    });
  }

  static async updatePost(postId: string, postData: any) {
    return this.request(`${API_ENDPOINTS.FEED.replace(API_BASE_URL, '')}/${postId}`, {
      method: 'PUT',
      body: JSON.stringify(postData),
    });
  }

  static async deletePost(postId: string) {
    return this.request(`${API_ENDPOINTS.FEED.replace(API_BASE_URL, '')}/${postId}`, {
      method: 'DELETE',
    });
  }
}

// Helper function to set auth token
export const setAuthToken = (token: string) => {
  localStorage.setItem('authToken', token);
};

// Helper function to remove auth token
export const removeAuthToken = () => {
  localStorage.removeItem('authToken');
};

// Helper function to get auth token
export const getAuthToken = () => {
  return localStorage.getItem('authToken');
};
