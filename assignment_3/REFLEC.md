
## Reflection Prompt

Include a short reflection addressing the following questions.
> **All reflection questions must be answered** to be eligible for full marks.
>
> Each response should be approximately **2 to 4 sentences** and should reference specific parts of your project where appropriate.
>
> **Honest reflections** about challenges, mistakes, or confusion are encouraged and **will not negatively impact your grade**.

1. Describe how your application handles user authentication. Where is the authentication state stored and how is it accessed across the app?

My Sleep Tracker application uses the React Context API to manage user authentication. The authentication state is stored in AuthContext.tsx, which keeps track of the user's information, authentication token, and login status. The AuthProvider is set up in _layout.tsx, and the useAuth hook is used to access authentication data across screens without needing to pass props between components.

2. Explain how your registration and login flows work. Which components or files handle these processes and how is user feedback provided?

The registration process is handled in register.tsx, where users enter their name, email, password, and password confirmation. The login process is managed in login.tsx, and both screens use functions from api.ts to communicate with the backend. Input validation ensures that all required fields are completed correctly before a request is sent. Users receive success or error messages depending on whether their registration or login attempt is successful.

3. If you implemented session persistence, describe how your application restores the user session when the app starts. If you did not implement it, explain that choice and describe how the app starts in an unauthenticated state.

I did not implement session persistence because it was optional, and I wanted to focus on the required authentication features and their testing. When the application starts, the user information and authentication token are initialized to null in AuthContext.tsx. As a result, the application begins in an unauthenticated state and directs users to the login screen before granting access to protected screens.

4. Explain how you access protected backend endpoints. Where do you attach the authentication token and how does your app handle invalid or expired tokens?

I access protected backend endpoints through the getRecords and createRecord functions in api.ts. The authentication token is included in the Authorization header as a Bearer token when sending GET and POST requests to the /entries endpoint. If the backend returns a 401 Unauthorized response, the application handles the error by clearing the authentication state and sleep records, then redirects the user to the login screen. I tested this behavior using an invalid token and confirmed that the unauthorized sleep entry was not saved.

5. Describe one challenge you encountered while implementing authentication, session management, or protected API access. Explain how you resolved the issue.

One challenge I encountered was that the Logout button was not working when I pressed it. I discovered that the onPress handler in index.tsx was referencing the logout function instead of executing it. I resolved this issue by changing onPress={() => logout} to onPress={() => logout()}. After making this change, I tested the Logout button and confirmed that the user was redirected to the login screen and could no longer access protected screens.

6. Choose one commit from your Git history that represents meaningful progress in this assignment. Include the commit message and explain what was implemented in that commit.

Commit ID: 0c2295a

Commit message: feat: save and display authenticated sleep records using shared state

This commit represents meaningful progress because it connected the Sleep Tracker application to the protected backend endpoints and shared record state. It allows authenticated users to save sleep entries and view their own records in the Sleep Log List. Using RecordsContext.tsx helps manage sleep records across the application without requiring each screen to maintain its own separate state.

***ENTER YOUR RESPONSE TO THE REFLECTION PROMPT HERE***
