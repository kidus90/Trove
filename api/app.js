import AsyncStorage from '@react-native-async-storage/async-storage';

// Set EXPO_PUBLIC_API_BASE_URL at build time (Render, Docker) or in a local .env file.
// For a phone on your LAN, use your computer's IP, e.g. http://192.168.1.10:3000
const envBaseUrl = process.env.EXPO_PUBLIC_API_BASE_URL || 'http://localhost:3000';

export const API_BASE_URL = envBaseUrl.replace(/\/+$/, '');

if (__DEV__) {
  console.log('🔗 API_BASE_URL resolved to:', API_BASE_URL);
}

export const ENDPOINTS = {
  login: '/login',
  logout: '/logout',
  users: '/users',
  me: '/me',
  books: '/books',
  book: (bookId) => `/books/${bookId}`,
  swapAction: (bookId) => `/books/${bookId}/swap_action`,
  myBooks: '/my_books',
  mySwaps: '/my_swaps',
  savedBooks: '/saved_books',
  swapAgreement: (swapAgreementId) => `/swap_agreements/${swapAgreementId}`,
  swapAgreementConfirm: (swapAgreementId) => `/swap_agreements/${swapAgreementId}/confirm`,
  swapAgreementDone: (swapAgreementId) => `/swap_agreements/${swapAgreementId}/done`,
  messages: '/messages',
  messagesBySwapId: (swapId) => `/messages?swap_id=${encodeURIComponent(swapId)}`,
  chatlists: '/chatlists',
  chatlistsByUserId: (userId) => `/chatlists?user_id=${encodeURIComponent(userId)}`,
  settingsEmailPrefs: '/settings/email_prefs',
  settingsProfile: '/settings/profile',
  settingsPassword: '/settings/password',
  transfer: '/transfer',
};

const resolveUrl = (endpoint) => {
  if (!endpoint) return API_BASE_URL;
  if (endpoint.startsWith('http://') || endpoint.startsWith('https://')) return endpoint;
  if (endpoint.startsWith('/')) return `${API_BASE_URL}${endpoint}`;
  return `${API_BASE_URL}/${endpoint}`;
};

export const apiFetch = (endpoint, options = {}) => {
  const url = resolveUrl(endpoint);
  return fetch(url, options);
};

export const apiFetchAuth = async (endpoint, options = {}) => {
  const token = await AsyncStorage.getItem('userToken');

  const originalHeaders = options.headers || {};
  const headers = {
    ...originalHeaders,
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };

  return apiFetch(endpoint, {
    ...options,
    headers,
  });
};
