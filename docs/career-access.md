# Career pathway access model

The prototype now separates two demo views:

- **My career:** loads and analyzes only the fixed fictional employee profile (ID `5`).
- **HR team view:** loads the fictional employee directory and allows an HR demo user to choose an associate.

## Access boundary limitation

The role switch is a UI demonstration, not authentication or authorization. The existing Express API does not verify identity and should not be treated as secure. Before production use, integrate an identity provider, resolve the employee ID from the authenticated session, and enforce authorization server-side. Employees must be denied access to another employee's profile or career analysis; HR users should be allowed the authorized directory-wide scope.

Do not use real employee personal data in this demo.
