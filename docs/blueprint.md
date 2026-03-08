# **App Name**: Faculty ERP Login

## Core Features:

- Email Input: An email input field with a default value, AK_AML220AK@ametuniv.ac.in.  Validates the email format.
- Password Input: A password input field with a default value, 24081999, and a minimum length validation of 6 characters.
- Firebase Authentication: Integrate with Firebase Authentication using signInWithEmailAndPassword for user login.
- Login Button: A 'Login' button that triggers Firebase authentication upon submission, including error message handling.
- Google Sign-In: A 'Continue with Google' button for authentication, which utilizes Firebase.
- Forgot Password: A 'Forgot Password?' link to navigate users to the password reset flow. In the backend, trigger a password reset email from Firebase when this flow is initiated by a user.
- Navigation on Success: Upon successful login, the app navigates to a /dashboard page.

## Style Guidelines:

- Primary color: Purple (#6C63FF) for the 'Login' button and key UI elements.
- Secondary color: Teal Green (#00BFA6) for the 'Continue with Google' button, offering a contrasting but complementary tone.
- Neutral background color: Light gray (#F9FAFB) to provide a clean and modern backdrop.
- Font: 'Inter', a sans-serif font, for both headings and body text to maintain a clean, modern, and readable design.
- Centered card design for the login form, ensuring a modern and focused user interface, which should be responsive for both Android and iOS devices.
- Use the Google icon for the 'Continue with Google' button to provide visual context and enhance user recognition.