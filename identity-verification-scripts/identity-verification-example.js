/*
IDENTITY VERIFICATION SCRIPT - RISK-BASED SIGN-UP EXAMPLE
Configured in: Settings > Users > Identity Verification > script editor

Purpose: On user sign-up, ask the IDV vendor (Ekata in this example) for an
identity risk score. Low-risk users are created right away (Invited);
high-risk users, and users the vendor call failed for, go through
manual sign-up approval.

NOTE: This example is assembled from the documented objects and methods and
has not been tested. For the exact vendor request URL and parameters, start
from Load Template > "Ekata IDV.js" and keep its request-building part.

Source: Idira Identity documentation — Configure an Identity Verification
workflow / Integrate with Ekata for Identity Verification
*/

var RISK_THRESHOLD = 300;   // Ekata identity_risk_score: higher = riskier

// Build the vendor request URL (API key + user data) — see the vendor template
var requestUrl = "<vendor request URL with API key and SignupRequest.Body values>";

var IDVResponse = createWebRequest("GET", requestUrl, 10);

if (!IDVResponse.Success) {
    // Vendor not reachable or returned an error: fall back to manual approval
    addAttributeInResponse("IDV error", IDVResponse.Error);
    createUserForSignupApproval(SignupRequest.Body);
} else {
    var score = IDVResponse.Result["identity_risk_score"];
    addAttributeInResponse("identity_risk_score", score);

    if (score > RISK_THRESHOLD) {
        // High risk: user created Locked, approvers notified
        createUserForSignupApproval(SignupRequest.Body);
    } else {
        // Low risk: user created and invited
        createUser(SignupRequest.Body);
    }
}
