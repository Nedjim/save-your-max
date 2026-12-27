import * as z from 'zod';
import { updateEmailSchema } from '../../schemas/auth/updateEmail.schema';
import { updatePasswordSchema } from '../../schemas/auth/updatePassword.schema';
import { updateProfileSchema } from '../../schemas/profile/editProfile.schema';
import { FormError } from '../common/forrm';
import { SIGNUP_ERROR } from '@/src/constants/auth/signup';

/**
 * Represents the different states of the authentication flow.
 *
 * * Each value corresponds to a specific step in the authentication process:
 *
 * 1. **signinRequest** - User is entering their credentials to sign in
 * 2. **signupRequest** - User is creating a new account
 * 3. **signupEmailSent** - A confirmation email has been successfully sent
 * 4. **signupConfirm** - User account is validated in Supabase, and the profile is created in the database
 * 5. **resetPasswordRequest** - User submits their email to receive a password reset link
 * 6. **resetPasswordEmailSent** - A password reset email has been successfully sent
 * 7. **resetPasswordConfirm** - User is entering a new password using the reset link
 * 8. **resetPasswordDone** - Password has been successfully updated
 * 9. **resetEmailDone** - Email has been successfully updated
 *
 * @example
 * const mode: AuthMode = 'signinRequest';
 */
export type AuthMode =
  | 'signinRequest'
  | 'signupRequest'
  | 'signupEmailSent'
  | 'signupConfirm'
  | 'resetPasswordRequest'
  | 'resetPasswordEmailSent'
  | 'resetPasswordConfirm'
  | 'resetPasswordDone'
  | 'resetEmailDone';

/**
 * Represents the query parameters returned by Supabase during the password recovery flow.
 * These parameters are automatically appended to the URL when the user is redirected
 * from the password reset email to the application.
 *
 * 1. **access_token** - Temporary access token used to authenticate the user during the recovery session
 * 2. **type** - Indicates the authentication flow type in Supabase (`recovery` for password reset, `signup` for new user account)
 * 3. **refresh_token** - Life duration of the access_token
 *
 */
export type AuthSearchParams = {
  access_token?: string;
  type?: 'recovery' | 'signup' | 'email_change';
  refresh_token?: string;
};

/**
 * Represents a user profile stored in the database.
 *
 * This model links application-specific user data to the Supabase authentication user.
 *
 * 1. **id** - Unique identifier (UUID) of the profile (primary key)
 * 2. **userId** - Identifier of the associated Supabase Auth user
 * 3. **name** - User name
 * 4. **surname** - User surname
 * 5. **pseudo** - User pseudonyme
 * 6. **dateOfBirth** - User date of birth (ISO 8601 string)
 * 7. **createdAt** - Identifier of the associated Supabase Auth user (ISO 8601 string)
 * 8. **updatedAt** - Last profile update date (ISO 8601 string)
 *
 * @example
 * const profile: Profile = {
 *   id: 'uuid-123',
 *   userId: 'supabase-user-456',
 *   createdAt: '2026-03-29T08:30:56.073Z',
 * };
 */
export type Profile = {
  id: string;
  userId: string;
  name?: string;
  surname?: string;
  pseudo?: string;
  dateOfBirth?: string;
  createdAt: string;
  updatedAt: string;
};

/**
 * Represents the credentials required by Supabase to authenticate a user.
 *
 * This payload is typically used for authentication requests such as sign-in or sign-up.
 *
 * 1. **email** - User's email address
 * 2. **password** - User's password (sensitive data)
 *
 * @example
 * const payload: SupabasePayload = {
 *   email: 'test@hotmail.fr',
 *   password: 'testpassword',
 * }
 */
export type SupabasePayload = {
  email: string;
  password: string;
};

/**
 * Payload used to update a Supabase authenticated user.
 *
 * 1. **email** - Updates the user's email address (requires confirmation).
 * 2. **password** - Updates the user's password.
 *
 * Notes:
 * - Updating the email triggers a confirmation email sent by Supabase.
 * - When updating the email, you can provide an `emailRedirectTo` option
 *   to control where the user is redirected after confirmation.
 * - Updating the password does NOT trigger a confirmation flow or redirection.
 * - The user must be authenticated to perform this action.
 *
 * @example
 * // Update password
 * const payload: UpdateUserPayload = {
 *   password: 'newSecurePassword123!',
 * };
 *
 * @example
 * // Update email
 * const payload: UpdateUserPayload = {
 *   email: 'new@email.com',
 * };
 */
export type UpdateUserPayload = {
  password?: string;
  email?: string;
};

export type SignupErrorType = (typeof SIGNUP_ERROR)[number];

export type RequestFormValues = z.infer<typeof updatePasswordSchema>;
export type UpdatedEmailFormValues = z.infer<typeof updateEmailSchema>;

export type UpdateProfileFormValues = z.infer<typeof updateProfileSchema>;
export type UpdateProfileFormErrors = {
  [key in keyof UpdateProfileFormValues]: FormError;
};
