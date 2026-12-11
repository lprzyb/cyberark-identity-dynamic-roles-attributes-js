/*
OIDC / OAUTH2 CUSTOM CLAIMS SCRIPTS — EXAMPLES
Configured in:
  OpenID Connect app: Apps > [OIDC App] > Tokens > Custom Logic
  OAuth2 Server app:  Apps > [OAuth2 App] > Advanced

Purpose: Add or change claims in the ID token, /userinfo response or access
token, and add or remove custom JWT headers.

Each EXAMPLE block below stands on its own — copy only the ones you need.
Use Test > Select User to view the resulting token and trace output.

Source: Idira Identity documentation — Claims and headers, OpenID Connect
Custom Logic, Okta IdP connector, PAM Self-Hosted OIDC trust, SCA API auth.
*/


// -----------------------------------------------------------------------------
// EXAMPLE 1: Claims from directory attributes
// -----------------------------------------------------------------------------
setClaim('email', LoginUser.Get('mail'));
setClaim('upn', LoginUser.Get('userprincipalname'));


// -----------------------------------------------------------------------------
// EXAMPLE 2: Multi-value claim with the user's Identity roles
// -----------------------------------------------------------------------------
setClaimArray('user_roles', LoginUser.RoleNames);
setClaim('user_uuid', LoginUser.Uuid);


// -----------------------------------------------------------------------------
// EXAMPLE 3: Token for Idira platform APIs (e.g. Secure Cloud Access API)
// OAuth2 Server app > Advanced. Returns tenant_id and user_roles in the token.
// -----------------------------------------------------------------------------
setClaim('tenant_id', TenantData.Get('CybrTenantID'));
setClaimArray('user_roles', LoginUser.RoleNames);
setClaim('user_uuid', LoginUser.Uuid);
setClaim('aud', 'cyberark.isp.uap');


// -----------------------------------------------------------------------------
// EXAMPLE 4: Claim value based on requested scope (PAM Self-Hosted OIDC trust)
// The custom scope must be in the app's authorized scope list.
// -----------------------------------------------------------------------------
if (Scopes.Contains("sharedcredentials")) {
    setClaim('preferred_username', 'shared-credentials-service-user$');
} else {
    setClaim('preferred_username', LoginUser.Get('userprincipalname'));
}
// Multi-instance PVWA behind a load balancer only:
setClaim('internal_session_id', InternalSessionId);


// -----------------------------------------------------------------------------
// EXAMPLE 5: Return authorized parameters sent by the client
// (Okta IdP connector sends app_instance_id and app_name.)
// Allowlist each parameter first: Tokens > Authorized Parameters.
// -----------------------------------------------------------------------------
setClaim('app_instance_id', AuthAdditionalParams.Get('app_instance_id'));
setClaim('app_name', AuthAdditionalParams.Get('app_name'));


// -----------------------------------------------------------------------------
// EXAMPLE 6: Sign-in URL (partner tenant URL for federated users)
// -----------------------------------------------------------------------------
setClaim('signInUrl', getSignInUrl());


// -----------------------------------------------------------------------------
// EXAMPLE 7: Custom JWT headers
// Default headers alg, typ and kid cannot be removed.
// -----------------------------------------------------------------------------
setCustomHeader('x_environment', 'production');
removeCustomHeader('app_id');   // drop the private app_id header if the RP rejects it
