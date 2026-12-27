import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';
import { SupabasePayload, UpdateUserPayload } from '../types/auth';
import { ApiError, ApiFetchPayload } from '../types/common/api';
import { SignupError } from '@/src/containers/auth/Signup/Error';
import 'expo-sqlite/localStorage/install';
import { createProfile, getProfile } from './profiles';

const BASE_SUPABASE_DEEP_LINK = 'saveyourmax://';

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL!;
const supabasePublishableKey =
  process.env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY!;

export const supabase = createClient(supabaseUrl, supabasePublishableKey, {
  auth: {
    storage: AsyncStorage,
    flowType: 'pkce',
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});

export async function apiFetch<TResponse, TBody = unknown>(
  payload: ApiFetchPayload<TBody>,
): Promise<TResponse> {
  const { endpoint, method, params } = payload;
  const userSession = await getUserSession();
  const token = userSession?.access_token;

  if (!token) {
    throw new Error('No access token available');
  }

  const queryParams = new URLSearchParams();

  Object.entries(params ?? {}).forEach(([key, value]) => {
    if (value === undefined) return;

    if (Array.isArray(value)) {
      value.forEach((item) => {
        queryParams.append(key, String(item));
      });
      return;
    }

    queryParams.append(key, String(value));
  });

  const queryString = queryParams.toString();

  const url = `${process.env.EXPO_PUBLIC_API_BASE_URL}/${endpoint}${
    queryString ? `?${queryString}` : ''
  }`;

  const res = await fetch(url, {
    method,
    body: JSON.stringify(payload.body),
    headers: {
      ...(payload.body !== undefined && {
        'Content-Type': 'application/json',
      }),
      Authorization: `Bearer ${token}`,
    },
  });

  if (res.status === 401) {
    await supabase.auth.signOut();
  }

  if (!res.ok) {
    const errorData = await res.json();

    const error: ApiError = {
      message: errorData?.message || 'Something went wrong!',
      statusCode: errorData?.statusCode || res.status,
      code: errorData?.code,
    };

    throw error;
  }

  return res.json();
}

export const getToken = async () => {
  const userSession = await getUserSession();

  return userSession?.access_token;
};

export const signInUser = async (supabasePayload: SupabasePayload) => {
  const { data, error } =
    await supabase.auth.signInWithPassword(supabasePayload);

  if (error) {
    throw new Error(error.message);
  }

  if (!data.session) {
    throw new Error('No session');
  }

  try {
    await getProfile();
    return data;
  } catch {
    await supabase.auth.signOut();
    throw new Error('No profile found');
  }
};

export const signOutUser = async () => {
  const { error } = await supabase.auth.signOut();

  if (error) {
    throw error;
  }
};

export const getUserSession = async () => {
  try {
    const { data, error } = await supabase.auth.getSession();

    if (error) {
      await supabase.auth.signOut();
      return null;
    }

    return data.session;
  } catch {
    await supabase.auth.signOut();
    return null;
  }
};

export const signupUser = async (user: SupabasePayload) => {
  const signupUrl = `${BASE_SUPABASE_DEEP_LINK}signup-confirm`;

  const { data, error: sessionError } = await supabase.auth.signUp({
    ...user,
    options: {
      emailRedirectTo: signupUrl,
    },
  });

  if (sessionError) {
    throw sessionError;
  }

  return data;
};

export const signupConfirmUser = async (code: string) => {
  const { data, error: codeError } =
    await supabase.auth.exchangeCodeForSession(code);

  if (codeError) {
    throw new SignupError('SIGNUP_EXCHANGE_CODE_ERROR', { cause: codeError });
  }

  if (!data.user) {
    throw new SignupError('SIGNUP_EXCHANGE_CODE_EMPTY_USER');
  }

  try {
    return await createProfile();
  } catch (createProfileError: unknown) {
    try {
      await signOutUser();
    } catch (err) {
      console.error(
        '[signupConfirmUser] Unexpected error during sign-out',
        err,
      );
    }

    throw new SignupError('SIGNUP_CREATE_PROFILE_ERROR', {
      cause: createProfileError,
    });
  }
};

export const resetPasswordEmail = async (email: string) => {
  const resetPasswordUrl = `${BASE_SUPABASE_DEEP_LINK}reset-password`;

  return await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: resetPasswordUrl,
  });
};

export const resetPassword = async (
  token: string,
  refreshToken: string,
  password: string,
) => {
  const { error: sessionError } = await supabase.auth.setSession({
    access_token: token,
    refresh_token: refreshToken,
  });

  if (sessionError) {
    throw sessionError;
  }

  const { error } = await supabase.auth.updateUser({
    password,
  });

  if (error) {
    throw error;
  }

  await supabase.auth.signOut();
};

export const updateUser = async (payload: UpdateUserPayload) => {
  const resetEmailURL = `${BASE_SUPABASE_DEEP_LINK}reset-email`;

  const { data, error } = await supabase.auth.updateUser(payload, {
    emailRedirectTo: resetEmailURL,
  });

  if (error) {
    throw error;
  }

  return data;
};

export const deleteUser = async (userId: string) => {
  const { data, error } = await supabase.auth.admin.deleteUser(userId);
  if (error) throw error;
  return data;
};
