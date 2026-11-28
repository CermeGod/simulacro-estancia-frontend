export class AppSettings {
  static API_ENDPOINT = typeof window === 'undefined' || window.location.hostname === 'localhost' ? 'http://localhost:8091/api' : '/api';
}
