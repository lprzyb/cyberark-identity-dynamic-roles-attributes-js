# CyberArk Identity — SAML Script Examples

> **Disclaimer:** This documentation is community-compiled based on testing and research. If something does not work or you encounter uncertainty, always refer to the official CyberArk documentation: https://docs.cyberark.com/identity/latest/en/content/resources/_topnav/cc_home.htm

There are two distinct SAML scripting contexts in CyberArk Identity. They serve different purposes and are configured in different places. A third, closely related context — the WS-Fed Advanced script — also builds a SAML assertion and is covered at the end.

---

## Script Types

### 1. SAML User Map Script
**Purpose:** Determines the username presented to the web application when standard mapping options are insufficient.

**Entry point:**
> Apps > [SAML App] > Account Mapping tab > "Use Account Mapping Script"

**Available objects:**

| Property / Method | Notes |
|---|---|
| `LoginUser.Username` | read/write — set this to define the mapped username |
| `LoginUser.Shortname` | short username without domain — works for both AD and Cloud Directory |
| `LoginUser.Email` | user's email address |
| `LoginUser.FirstName` | first name |
| `LoginUser.LastName` | last name |
| `LoginUser.Password` | writable — can pass a password to the SP |
| `LoginUser.GroupNames` | array of group memberships |
| `LoginUser.ServiceName` | directory source name |
| `LoginUser.ServiceType` | `"ADProxy"`, `"LDAPProxy"`, `"CDS"`, `"FDS"` |
| `LoginUser.Get('attribute')` | retrieve a directory attribute (e.g. `'mail'`, `'uid'`) |
| `Application.Get('Name')` | application name and other app properties |

**Additional functions available in this context:**

```javascript
createWebRequest(url)   // create an HTTP request object
readContent(request)    // execute request, return response body as string
```

> These enable API calls from within the mapping script — e.g. pulling credentials from CyberArk CCP. Evaluate security implications before using in production.

**Files:**
- [`saml-user-map-example.js`](saml-user-map-example.js) — generic mapping patterns
- [`saml-account-mapping-examples.js`](saml-account-mapping-examples.js) — real-world examples (shortname, domain prefix, CCP API, email parsing)

---

### 2. SAML Response Script
**Purpose:** Customizes the SAML assertion — controls the subject, attributes, signing, audience, and recipient.

**Entry point:**
> Apps > [SAML App] > SAML Response tab > Custom Logic

**Available objects:**
- `LoginUser` — authenticated user (read/write); same properties as User Map Script plus `FirstName`, `LastName`, `RoleNames`, `GroupDNs`, `GetValues()`, `GetGroupAttributeValues()`
- `Application` — target app (read-only)

**Global variables:**
- `ApplicationUrl` / `ServiceUrl` — Assertion Consumer Service URL
- `Issuer` — Entity ID
- `UserIdentifier` — synonym for `LoginUser.Username` (the mapped account name)
- `AssertionConsumerServiceURL` / `AssertionConsumerServiceIndex`

**Assertion-set methods:**

| Method | Purpose |
|--------|---------|
| `setSubjectName(username)` | Subject NameID |
| `setAttribute(name, value)` | Single-value assertion attribute |
| `setAttributeArray(name, array)` | Multi-value assertion attribute |
| `setIssuer(issuer)` | Issuer entity ID |
| `setAudience(audience)` | Audience restriction URL |
| `setRecipient(recipient)` | ACS URL in SubjectConfirmationData |
| `setServiceUrl(targetUrl)` | TARGET form element value |
| `setHttpDestination(url)` | HTTP POST binding destination |
| `setRelayState(state, overwrite)` | RelayState value; overwrite=true replaces SP-provided state |
| `setVersion('2')` | SAML version: `"1"` (1.1) or `"2"` (2.0, default) |
| `setSignatureType('Response')` | `"Response"` or `"Assertion"` (default: Response) |
| `setDigestMethodAlgorithm('sha256')` | sha1, sha256, sha384, sha512 |
| `setNameFormat(format)` | NameID Format value (SAML 2.0 only) |
| `setAuthenticationMethod(uri)` | Authentication type per SAML 2.0 spec §7.1 |
| `setSubjectConfirmationMethod(uri)` | SAML confirmation method URI |

**File:** [`saml-response-example.js`](saml-response-example.js)

---

### 3. WS-Fed Advanced Script
**Purpose:** Builds the SAML assertion carried inside the WS-Federation Request Security Token Response (RSTR) for custom WS-Fed applications (for example RDWeb). The default script does not work as-is; you must edit it.

**Entry point:**
> Apps > [Custom WS-Fed App] > Advanced

**Available objects:** `LoginUser` (`Username`, `Get()`, `GroupNames`, `EffectiveGroupNames`, `GroupDNs`, `EffectiveGroupDNs`), `Application.Get()`, plus the globals `Issuer`, `ServiceUrl`, `UserIdentifier`.

**Required functions** (most are pre-filled from Application Settings):

| Function | Purpose |
|--------|---------|
| `setVersion('1')` | SAML version inside the RSTR: `"1"` or `"2"` (default 2) |
| `setIssuer(Issuer)` | Issuer |
| `setSubjectName(LoginUser.Username)` | Assertion subject |
| `setAudience(url)` / `setRecipient(url)` | Audience and recipient |
| `setSignatureType('Assertion')` | Sign `"Response"` (whole RSTR, default) or `"Assertion"` only |
| `setServiceUrl(ServiceUrl)` | TARGET form field value when posting the RSTR |
| `setHttpDestination(ServiceUrl)` | URL the RSTR is posted to |

**Claim functions used in WS-Fed scripts:**

| Function | Purpose |
|--------|---------|
| `setClaim(name, value)` | Add a claim (e.g. `EmailAddress`) |
| `setCustomAttribute(name, namespace, value)` | Add an attribute with an explicit claim namespace |
| `addSubjectToAttrStatement("True")` | Repeat the subject inside the attribute statement |
| `setAuthenticationMethod(uri)` | e.g. `urn:federation:authentication:windows` |

**Test:** Click **Test** and select a user to see the SSO token and the script trace.

**File:** [`ws-fed-rdweb-example.js`](ws-fed-rdweb-example.js)

---

## Gotchas

- Backslash characters in attribute values must be doubled: `"DOMAIN\\\\user"`
- `LoginUser.FirstName` / `LastName` are parsed from `DisplayName` for some directory services — if `DisplayName` is null the script will fail; handle null cases explicitly
- `LoginUser.Get()` queries the directory connector on each call (except `Username`, which is cached) — minimize calls
- The default template in the editor is not a working script; it must be modified before saving
- Use the **Preview SAML Response** feature to test against a specific user before deploying

## References

- [SAML User Map Script — CyberArk Docs](https://docs.cyberark.com/identity/latest/en/content/applications/appsscriptref/samlusermapscript.htm)
- [SAML Response Script — CyberArk Docs](https://docs.cyberark.com/identity/latest/en/content/applications/appsscriptref/samlcustscript.htm)
- [How to log into a SAML app with a different username — CyberArk Community KB](https://community.cyberark.com/s/article/How-to-log-into-a-SAML-application-with-a-different-username-than-the-user-s-CyberArk-username)
- [Scripting Contexts Comparison — README.md](../README.md)
