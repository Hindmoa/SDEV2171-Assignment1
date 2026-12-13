## Reflection Prompt

Include a short reflection addressing the following questions.

> **All reflection questions must be answered** to be eligible for full marks.

> Each response should be approximately **2 to 4 sentences** and should reference specific parts of your project where appropriate.

> **Honest reflections** about challenges, mistakes, or confusion are encouraged and **will not negatively impact your grade**.

1. Which hardware feature did you implement and why do you think it is useful in a sleep-tracking application?

I implemented a camera-based Sleep Environment feature using Expo Camera in the sleep-environment.tsx file. This feature allows users to capture and view photos of their sleeping environment, such as bedroom lighting, room setup, and other conditions that may influence sleep. I believe this feature is useful because it helps users document environmental factors that could affect their sleep and provides additional context alongside their sleep records. However, the camera feature does not directly measure sleep quality, diagnose sleep issues, or provide medical assessments. Instead, it serves as a tool for recording and reviewing environmental conditions that users may consider when evaluating their sleep habits.

2. Identify one area where your implementation could be optimized or refactored.

One area I could improve is the sleep-environment.tsx file, which currently combines camera logic, permission handling, error handling, and user interface code in a single component. To improve the design, I could move the camera functionality into a reusable custom hook and place the camera preview and related UI into separate components. This would reduce the size and complexity of the file, improve code organization, and make the application easier to maintain and test. These changes would not affect the existing functionality but would improve the overall structure and readability of the code.

3. Explain how your implementation balances usability, simplicity, and technical limitations.

I designed the Sleep Environment screen to be simple and user-friendly by providing clear instructions and easy-to-use buttons for capturing and removing photos. I also included loading indicators and informative error messages to help users understand what to do if camera access is unavailable or permission is denied. To keep the feature straightforward and reduce complexity, captured photos are stored and displayed only during the current session rather than being uploaded to the backend. This approach minimizes privacy concerns while still allowing users to document environmental factors that may affect their sleep.

4. Discuss one limitation or weakness of your hardware feature and how it could affect user trust or accuracy.

One area I could improve is the sleep-environment.tsx file, which currently combines camera logic, permission handling, error handling, and user interface code in a single component. To improve the design, I could move the camera functionality into a reusable custom hook and place the camera preview and related UI into separate components. This would reduce the size and complexity of the file, improve code organization, and make the application easier to maintain and test. These changes would not affect the existing functionality but would improve the overall structure and readability of the code.

5. Explain how your application handles permissions and hardware-related errors. What happens if permission is denied or the hardware feature is unavailable?

My application uses the `useCameraPermissions()` hook from Expo Camera to request camera access before allowing users to capture photos. If permission is denied, the application displays a clear message explaining how users can enable camera access. If the camera is unavailable or photo capture fails, the application shows an error message, disables the Capture Photo button, and provides a Retry Camera button so users can attempt to reconnect without restarting the application.

I tested these scenarios by temporarily disabling my laptop's webcam and verifying that the application responded appropriately. After re-enabling the webcam, I successfully restored camera functionality using the Retry Camera feature without refreshing the browser. This testing confirmed that the application handles camera permission and hardware availability issues gracefully while providing useful feedback to users.


6. Choose one commit from your Git history that represents meaningful progress in this assignment. Include the commit message and explain what was implemented in that commit.

One commit that represents meaningful progress is **3553b10**, with the commit message **"fix: improve camera capture recovery and document hardware testing."** In this commit, I improved the error handling in the `takePhoto()` function by disabling the Capture Photo button when photo capture fails and providing users with a way to retry the operation. I also documented the results of my hardware testing in `assignment_4/TESTING.md`.

This commit was meaningful because it improved the reliability and usability of the camera feature. Users can now recover from camera errors without restarting the application, resulting in a better user experience. The testing documentation also provides evidence that the feature was tested under realistic hardware failure scenarios and behaved as expected.

***ENTER YOUR RESPONSE TO THE REFLECTION PROMPT HERE***