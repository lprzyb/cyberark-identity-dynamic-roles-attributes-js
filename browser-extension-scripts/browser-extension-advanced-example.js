/*
BROWSER EXTENSION (ADVANCED) SCRIPT - EXAMPLE
Configured in: Apps > [Browser Extension (advanced) App] > Advanced tab

Purpose: Tells the Identity browser extension where the login form is and
which values to fill in. Internet Explorer gets a different login page with a
"next page" link that must be clicked before the username/password step.

Replace the URL and all CSS selectors with the ones from your application
(find them with the browser developer tools).

Source: Idira Identity documentation — Browser extension scripting environment reference
*/

loginData.applicationUrl = "https://acme.com/login";
loginData.submitPattern = "button#go";      // optional: only if Enter does not submit
loginData.formPattern = "form#form1";       // optional

if (WebBrowserType == "IE") {
    loginData.addField("username", "input#user2", LoginUsername);
    loginData.addField("password", "input#pass2", LoginPassword);
    // Click the link first, then run the standard login step ("ups" — presumably
    // username/password/submit; the docs show it without explaining it)
    loginData.order = [["click", "a#nextpage"], ["ups"]];
} else {
    loginData.addField("username", "input#username1", LoginUsername);
    loginData.addField("password", "input#password1", LoginPassword);
    // Wait up to 3 s for the selectors to appear (JavaScript-rendered forms)
    loginData.globalSelectorTimeout = 3000;
}
