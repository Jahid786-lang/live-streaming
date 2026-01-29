import { authStorage } from '@/store/auth.storage';
import axios, { AxiosError, AxiosInstance } from 'axios';

const API_BASE_URL = 'http://192.168.1.7:3000/api'; // Android emulator
// const API_BASE_URL = 'http://localhost:3000/api'; // iOS simulator

export interface ApiError {
  status?: number;
  message: string;
  data?: any;
  isNetworkError?: boolean;
}

class ApiClient {
  private instance: AxiosInstance;

  constructor() {
    this.instance = axios.create({
      baseURL: API_BASE_URL,
      timeout: 15000,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    this.setupInterceptors();
  }

  private setupInterceptors() {
    // Request Interceptor (Auth token, etc.)
    this.instance.interceptors.request.use(
      async (config) => {
        // future: JWT token
        const token = authStorage.getToken();
        if (token) config.headers.Authorization = `Bearer ${token}`;
        return config;
      },
      (error) => Promise.reject(error)
    );

    // Response Interceptor (Global Error Handling)
    this.instance.interceptors.response.use(
      (response) => response,
      (error: AxiosError) => {
        const apiError: ApiError = {
          message: 'Something went wrong',
        };

        if (error.response) {
          apiError.status = error.response.status;
          apiError.data = error.response.data;
          apiError.message =
            (error.response.data as any)?.message ||
            `Server Error (${error.response.status})`;
        } else if (error.request) {
          apiError.isNetworkError = true;
          apiError.message = 'Network error. Please check your internet.';
        } else {
          apiError.message = error.message;
        }

        return Promise.reject(apiError);
      }
    );
  }

  get client() {
    return this.instance;
  }
}

export const apiClient = new ApiClient().client;
