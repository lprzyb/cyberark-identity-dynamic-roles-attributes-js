# CyberArk Identity — OIDC / OAuth2 Custom Claims Scripts

> **Disclaimer:** This documentation is community-compiled based on testing and research. If something does not work or you encounter uncertainty, always refer to the official CyberArk documentation: https://docs.cyberark.com/identity/latest/en/content/resources/_topnav/cc_home.htm

OpenID Connect and OAuth2 Server applications have a script that adds or changes **claims** in the issued tokens and **headers** in the JWT.

---

## Where the Script Lives

| App type | Entry point | Affects |
|---|---|---|
| OpenID Connect | Apps > [OIDC App] > Tokens > Custom Logic | ID token and `/userinfo` response |
| OAuth2 Server | Apps > [OAuth2 App] > Advanced ("Script to set custom claims") | Access token (JWT) |

Click **Test** and select a user to see the generated token and the script trace. **Reset Script** restores the default template. The default template is not a working script; edit it first.

---

## Available Objects

| Object / variable | Notes |
|---|---|
| `LoginUser.Username` | Account-mapped username |
| `LoginUser.Get('attr')` | Directory attribute (e.g. `'mail'`, `'userprincipalname'`) |
| `LoginUser.Uuid` | User UUID |
| `LoginUser.RoleNames` | Array of Identity role names |
| `LoginUser.GroupNames` / `EffectiveGroupNames` | Direct / nested group names (arrays) |
| `LoginUser.GroupDNs` / `EffectiveGroupDNs` | Direct / nested group DNs (arrays) |
| `Application.Get('prop')` | Application property, e.g. `Application.Get('URL')` |
| `Issuer` | Issuer from Application Settings (same as `Application.Get('Issuer')`) |
| `Scopes` | Requested scopes — `Scopes.Contains('name')` |
| `AuthAdditionalParams.Get('name')` | Value of an **Authorized Parameter** sent by the client as `additional_params` |
| `TenantData.Get('CybrTenantID')` | Tenant ID (used by Idira platform API integrations) |
| `InternalSessionId` | Internal session ID (used by PAM Self-Hosted multi-PVWA setups) |

## Functions

| Function | Purpose |
|---|---|
| `setClaim(name, value)` | Add or override a single-value claim |
| `setClaimArray(name, array)` | Add a multi-value claim |
| `setIssuer(Issuer)` | Set the issuer |
| `getSignInUrl()` | Sign-in URL for the user; returns the partner tenant URL for federated users |
| `setCustomHeader(name, value)` | Add a custom JWT header |
| `removeCustomHeader(name)` | Remove a header (e.g. the private `app_id` header) if the relying party rejects it. Default headers `alg`, `typ`, `kid` cannot be removed |

---

## Gotchas

- **Custom scopes** used with `Scopes.Contains()` must be added to the app's **authorized scope list**, or they are not processed. The predefined `profile`, `email`, `address`, `phone` scopes don't need this.
- **Authorized parameters** read with `AuthAdditionalParams.Get()` must be allowlisted in the app (Tokens > Authorized Parameters) first.
- Non-default standard claims such as `nickname`, `address` or `preferred_name` are not standard Identity attributes. Create them as additional attributes, then set them with `setClaim()`.
- The docs spell some functions differently in different places (`SetClaim` / `setClaim`, `getSignInURL` / `getSignInUrl`). The examples here use the camelCase forms shown in the code samples.
- Custom scopes and claims on OIDC are marked as an **early access** feature in the docs.

---

## Files

- [`oidc-custom-claims-examples.js`](oidc-custom-claims-examples.js) — standalone examples: directory attributes, role arrays, tenant ID, scope-based claims, authorized parameters, sign-in URL, custom headers

## References

- [Claims and headers — Idira Identity Developer docs](https://docs.cyberark.com/snapshot/identity/en/content/developer/oidc/claims.htm)
- Idira Identity docs: *Customize the OpenID Connect Custom Logic script*
- [Scripting Contexts Comparison — README.md](../README.md)
