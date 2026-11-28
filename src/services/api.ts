
import * as SecureStore from 'expo-secure-store';

const API_URL = process.env.EXPO_PUBLIC_API_URL;
const SESSION_KEY = 'conexo_session_a2';

export type A2Session = {
  token: string;
  id: number;
  nome: string;
  perfil: 'RESPONSAVEL' | 'ADMIN';
};

// Salva a sessão após o login.
export async function saveSession(session: A2Session) {
  await SecureStore.setItemAsync(
    SESSION_KEY,
    JSON.stringify(session)
  );
}

// Recupera a sessão do usuário.
export async function getSession(): Promise<A2Session | null> {
  const session = await SecureStore.getItemAsync(SESSION_KEY);

  return session ? JSON.parse(session) : null;
}

// Encerra a sessão.
export async function clearSession() {
  await SecureStore.deleteItemAsync(SESSION_KEY);
}

type RequestOptions = {
  method?: string;
  body?: unknown;
  authenticated?: boolean;
};

// Envia solicitações ao servidor Spring Boot.
export async function apiRequest<T>(
  path: string,
  options: RequestOptions = {}
): Promise<T> {
  if (!API_URL) {
    throw new Error('Endereço da API não configurado.');
  }

  const {
    method = 'GET',
    body,
    authenticated = true,
  } = options;

  const headers: Record<string, string> = {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  };

  if (authenticated) {
    const session = await getSession();

    if (!session?.token) {
      throw new Error('Faça login para continuar.');
    }

    headers.Authorization = `Bearer ${session.token}`;
  }

  const response = await fetch(`${API_URL}${path}`, {
    method,
    headers,
    body: body === undefined
      ? undefined
      : JSON.stringify(body),
  });

  if (!response.ok) {
    throw new Error(`Erro na API: ${response.status}`);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return response.json();
}
