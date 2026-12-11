/*
WS-FED ADVANCED SCRIPT - RDWEB EXAMPLE
Configured in: Apps > [Custom WS-Fed App] > Advanced

Purpose: Builds the SAML 1.1 assertion inside the WS-Fed RSTR for Microsoft
Remote Desktop Web Access (RDWeb). Sends the user's email address as the
EmailAddress claim and the UPN as a "upn" claim.

The email falls back to userPrincipalName when the AD 'mail' attribute is empty.

Resource Application URL in Application Settings:
  https://<rdweb server>/RDWeb/Pages/Default.aspx

Source: Idira Identity documentation — RDWeb / Custom WS-Fed applications
*/

setVersion('1');
setIssuer(Issuer);
setServiceUrl(ServiceUrl);
setSubjectName(LoginUser.Username);
setAuthenticationMethod('urn:federation:authentication:windows');
setAudience(ServiceUrl);
setRecipient(ServiceUrl);
setSignatureType('Assertion');
setHttpDestination(ServiceUrl);

var email = LoginUser.Get('mail');
if (!email || email == '') {
    setClaim('EmailAddress', LoginUser.Get('userprincipalname'));
} else {
    setClaim('EmailAddress', email);
}

addSubjectToAttrStatement("True");
setCustomAttribute("upn", "http://schemas.xmlsoap.org/ws/2005/05/identity/claims", LoginUser.Get("userprincipalname"));
