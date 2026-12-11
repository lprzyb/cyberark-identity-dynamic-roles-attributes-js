# CyberArk Identity — Identity Verification (IDV) Scripts

> **Disclaimer:** This documentation is community-compiled based on testing and research. If something does not work or you encounter uncertainty, always refer to the official CyberArk documentation: https://docs.cyberark.com/identity/latest/en/content/resources/_topnav/cc_home.htm

The Identity Verification script runs when an external user signs up through the **signup API**. It can call a third-party IDV service (for example Ekata), then do one of three things:
- create the user straight away
- create the user and start a **manual sign-up approval**
- add data to the signup API response

---

## Entry Point

> Settings > Users > Identity Verification > (select IDV vendor) > Next > script editor

Click **Load Template** to start from a vendor sample, for example *Ekata IDV.js*. The full setup also needs a **Manual Sign-up Approvers List** and **Sign-up Email Settings** on the same page.

---

## Objects

| Object | Description | Example |
|---|---|---|
| `SignupRequest` | The whole signup API request | `SignupRequest.Body`, `SignupRequest.Headers` |
| `SignupRequest.Body` | Standard and custom user attributes sent in the request | `SignupRequest.Body.Name`, `SignupRequest.Body.state_code` |
| `SignupRequest.Headers` | Request headers | `SignupRequest.Headers.IPAddress` |

## Methods

| Method | Description | Returns |
|---|---|---|
| `createWebRequest(type, uri, timeoutSec, payload)` | HTTP `GET`/`POST` to the IDV vendor | `{ Success, Result, Error, HttpStatusCode }` |
| `createUser(SignupRequest.Body)` | Create the user (status **Invited**) | user UUID |
| `createUserForSignupApproval(SignupRequest.Body)` | Create the user **Locked** and send an approval request to the approvers | user UUID if approved; none if rejected |
| `addAttributeInResponse(name, value)` | Add a field to `IntegrationResponse` in the signup API response | — |
| `getUUID()` | Random unique identifier string | string |

## Approval Workflow

| Outcome | What happens |
|---|---|
| `createUser()` | The user is created as **Invited** and gets an invitation email |
| `createUserForSignupApproval()` | The user is created as **Locked**. The user gets an "approval pending" email and the approvers get review emails. If approved, the user becomes **Invited**. If rejected, the user is deleted |

Approvers act on requests in **User Portal > Requests** or **Admin Portal > Core Services > Requests**. Each user's IDV request and response is shown on that user's **Identity Verification Details** tab.

---

## Files

- [`identity-verification-example.js`](identity-verification-example.js) — risk-score based sign-up: auto-create low-risk users and send high-risk users for approval

## References

- Idira Identity docs: *Configure an Identity Verification workflow*, *Integrate with Ekata for Identity Verification*
- [Scripting Contexts Comparison — README.md](../README.md)
