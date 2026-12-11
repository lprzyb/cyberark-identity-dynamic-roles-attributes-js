# CyberArk Identity — Browser Extension (advanced) Scripts

> **Disclaimer:** This documentation is community-compiled based on testing and research. If something does not work or you encounter uncertainty, always refer to the official CyberArk documentation: https://docs.cyberark.com/identity/latest/en/content/resources/_topnav/cc_home.htm

The **Browser Extension (advanced)** custom app template signs users in to web apps that use a username/password form. Every app built from this template needs a script, which tells the browser extension where the login form is and what to put in it.

Use it instead of the plain Browser Extension template when the app has a **dynamic login URL** (for example, one per user) or serves **different login pages per browser**.

---

## Entry Point

> Apps > Add Web Apps > Custom > Browser Extension (advanced) > Advanced tab > Edit

The account mapping (Account Mapping tab) can also use a script. It uses the same `LoginUser` object as the [SAML user map script](../SAML-scripts/README.md).

---

## Before You Write the Script

Use the browser developer tools to find the **CSS selectors** for:
- username field
- password field
- submit button (optional; needed only if Enter doesn't submit the form)
- form (optional)

Also note the login page URL.

**Selector tips:**
- Check that a selector is unique: `document.querySelectorAll('input#userid').length` should return `1`.
- The login field can't be inside an iFrame. Captcha, Flash, Java and other embedded logins are not supported.
- 301/302 redirects are supported, so use the short URL. Meta-refresh redirects are **not** supported.
- If several pages show a login box, use the one that loads fastest. The extension starts once the page has fully loaded.
- To check whether a page builds its form with JavaScript, disable JavaScript and look at the HTML.

---

## `loginData` Object

| Property | Type | Description |
|---|---|---|
| `applicationUrl` | string | URL to submit the username and password to |
| `submitPattern` | string | Selector of the submit button (optional) |
| `formPattern` | string | Selector of the login form (optional) |
| `order` | array of arrays | Login steps when the order isn't username → password → submit (optional) |
| `globalSelectorTimeout` | integer | Milliseconds to wait for selectors to appear; `0` or less means no timeout (optional) |

| Method | Description |
|---|---|
| `loginData.addField(name, selector, value)` | Add a login field. `name` is usually `"username"` or `"password"` |

## Global Variables

| Variable | Type | Description |
|---|---|---|
| `LoginUsername` | string | Mapped username for the app |
| `LoginPassword` | string | Password for the app (read/write; same as `LoginUser.Password`) |
| `LoginUser` | object | Same as SAML: `Username`, `Password`, `FirstName`, `LastName`, `GroupNames`, `EffectiveGroupNames`, `GroupDNs`, `EffectiveGroupDNs`, `Get('adAttr')` |
| `WebBrowserType` | string | `Other`, `Chrome`, `Firefox`, `IE`, `Safari` |
| `IsMobileBrowser` | boolean | `true` on mobile browsers |
| `RequesterUserAgent` | string | Browser user-agent |

## Application Object

`Application.Get(property)` is read-only, and property names are case-sensitive. Supported names: `Name`, `Description`, `Icon`, `TemplateName`, `WebAppType`, `UserName Strategy`, `UserPassScript`, `_RowKey` (app UUID), `_PartitionKey` (customer ID).

## Global Method

`encode(value)` returns an HTML-safe version of a string.

---

## Files

- [`browser-extension-advanced-example.js`](browser-extension-advanced-example.js) — browser-specific selectors, a custom login order and a selector timeout

## References

- Idira Identity docs: *Custom Browser Extension (advanced) applications*, *Write a custom Browser Extension (advanced) script*, *Browser extension scripting environment reference*
- [Scripting Contexts Comparison — README.md](../README.md)
