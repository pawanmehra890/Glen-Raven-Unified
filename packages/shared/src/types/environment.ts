export interface EnvTokenPayload {}

export interface EnvTokenResponse {
  access_token: string;
  display_name: string;
  expires_in: number;
  'not-before-policy': number;
  refresh_expires_in: number;
  scope: string;
  token_type: string;

  // organization_id: string;
  // refresh_token: string;
  // session_state: string;
}
