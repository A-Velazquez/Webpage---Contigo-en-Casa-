// Las peticiones pasan por el proxy de Next.js para mantener el frontend y la
// cookie de sesión bajo el mismo origen (localhost / dominio de producción).
const API_BASE_PATH = '/backend';

type ApiErrorPayload = {
  message?: string;
  error?: string;
};

export async function apiRequest<T>(path: string, init: RequestInit = {}): Promise<T> {
  const headers = new Headers(init.headers);
  headers.set('Accept', 'application/json');

  if (init.body && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }

  let response: Response;

  try {
    response = await fetch(`${API_BASE_PATH}${path}`, {
      ...init,
      headers,
      credentials: 'include',
    });
  } catch {
    throw new Error('No fue posible conectar con el servidor. Comprueba que la API esté activa.');
  }

  const payload = await response.json().catch(() => ({})) as ApiErrorPayload & T;

  if (!response.ok) {
    throw new Error(payload.message || payload.error || 'El servidor respondió con un error.');
  }

  return payload as T;
}
