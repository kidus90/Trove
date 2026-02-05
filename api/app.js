import AsyncStorage from '@react-native-async-storage/async-storage';
import Constants from 'expo-constants';

const getDevServerHost = () => {
  const hostUri =
    Constants.expoConfig?.hostUri ||
    Constants.manifest2?.extra?.expoClient?.hostUri ||
    Constants.manifest2?.extra?.expoGo?.debuggerHost ||
    Constants.manifest?.debuggerHost;

  if (!hostUri || typeof hostUri !== 'string') return null;
  return hostUri.split(':')[0];
};

const isIpv4 = (value) => /^\d{1,3}(?:\.\d{1,3}){3}$/.test(value);

const envBaseUrl = process.env.EXPO_PUBLIC_API_BASE_URL || 'http://10.46.101.26:3000';
const devHost = getDevServerHost();

export const API_BASE_URL =
  envBaseUrl || (devHost && isIpv4(devHost) ? `http://${devHost}:3000` : 'http://localhost:3000');

// Debug: log the resolved URL in development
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
