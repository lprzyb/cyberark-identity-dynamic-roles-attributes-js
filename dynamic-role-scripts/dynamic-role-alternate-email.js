/*
DYNAMIC ROLE: Identify Users with No Primary Email but an Alternate Email
Credit: Kevin Creason

Returns true for users whose primary email (User.Mail) is empty but who have
an alternate email attribute populated.
Handles both Active Directory (AD) users and Cloud Directory (CUS) users.

AD users: checks the 'alternateEmail' attribute via User.Properties.Properties
CUS users: checks the 'alternate_email' attribute via User.Properties.Properties

Replace the attribute names below with the ones used in your environment.
*/

if (User.UserType == 'AD') {
    // User is an Active Directory user
    trace('AD user with primary mail: ' + User.Mail);
    trace('AD alternate email attribute: ' + User.Properties.Properties['alternateEmail']);
    if (!User.Mail && User.Properties.Properties['alternateEmail']) {
        return true;
    }
} else if (User.UserType == 'CUS') {
    // User is a Cloud Directory user
    trace('CUS user with primary mail: ' + User.Mail);
    trace('CUS alternate email attribute: ' + User.Properties.Properties['alternate_email']);
    if (!User.Mail && User.Properties.Properties['alternate_email']) {
        return true;
    }
}

return false;
