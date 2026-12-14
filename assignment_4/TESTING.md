Assignment 4 — Hardware Testing

Date: December 10, 2026

1. Testing Environment
    Device: ASUS Windows laptop
    Browser: Google Chrome
    Hardware: ASUS FHD webcam
    Framework: React Native, Expo and Expo Camera
    Application: Sleep Tracker

2. Hardware Testing Results
Test                                        Result

Camera permission request                   Passed
Camera permission approval                  Passed
Camera permission denial                    Passed
Permission restoration                      Passed
Unavailable camera capture error            Passed
Helpful error feedback                      Passed
Capture button disabled after failure       Passed
Retry Camera button displayed               Passed
Camera recovery without refreshing          Passed
Photo capture and display                   Passed
Photo removal                               Passed
Repeated photo capture                      Passed
Navigation back to Home                     Passed
Reopening Sleep Environment                 Passed

3. Issue Identified

During testing, I temporarily disabled the webcam using Windows Device Manager. The application displayed a capture error, but the Capture Photo button remained enabled and the Retry Camera button did not appear.

4. Solution Implemented

I updated the error handling inside the takePhoto() function in src/app/sleep-environment.tsx. The updated code resets the camera readiness state, marks the camera as failed and displays a helpful error message. This disables the Capture Photo button and allows the user to retry the camera.

5. Recovery Testing

After re-enabling the webcam, I selected Retry Camera without refreshing the browser. The error message disappeared, the camera preview returned, and I successfully captured and removed a photo.

6. Testing Limitations

Testing was performed using actual webcam hardware on a Windows laptop through Google Chrome. Camera functionality on a physical Android or iOS device has not yet been verified.

7. Conclusion

The browser-based hardware tests demonstrated that the application can request camera permission, handle denied access, capture and display photos, and recover from a camera capture failure without crashing.


Application Regression Testing

Date: December 11, 2026

1. Testing Environment
    Device: ASUS Windows laptop
    Browser: Google Chrome
    Application: Sleep Tracker
    Backend: Node.js and Express
    Frontend: React Native and Expo

2. Regression Testing Results

Test all passed
    Backend and frontend startup
    New user registration
    User login
    Protected navigation
    Sleep entry creation
    Sleep duration calculation across midnight
    Form validation
    Backend data retrieval
    Sleep Statistics display
    Shared state updates
    Sleep Environment navigation
    Camera preview and photo capture
    Photo removal
    Existing sleep records preserved after camera use
    User logout
    User data isolation
    Data retrieval after logout and login

3. User Data Isolation

I tested the application using two separate user accounts. The newly registered account initially   displayed no sleep entries, while the previous account retained its five existing records. After creating a sleep entry in the new account, only that account's record was displayed.   

4. Statistics Verification

I created a sleep entry using a bedtime of 22:00, a wake time of 06:00, and an Excellent sleep quality rating.

Statistic	              Expected	          Actual
Average Sleep Quality	    5.0/ 5	           5.0/ 5
Average Time to Bed	        22:00	           22:00
Average Wake Time	        06:00	           06:00
Total Sleep Entries	          1	                 1
Average Sleep Duration	    8 hours	           8 hours


5. Backend Persistence

After logging out, refreshing the browser, and logging back into the test account, the saved sleep entry was successfully retrieved from the backend. The Sleep List and Sleep Statistics displayed the correct information.

6. Screenshot Evidence

A screenshot showing retrieved sleep entries is included in the screenshots folder.

7. Testing Limitations

Testing was performed on a Windows laptop using Google Chrome and actual webcam hardware. Camera functionality on physical Android and iOS devices has not been verified.

8. Conclusion

Regression testing confirmed that the camera feature works alongside the existing authentication, navigation, sleep entry creation, data retrieval, and statistics functionality. No additional code changes were required based on today's testing results.

December 13, 2026 — Final Assignment 4 Verification

Technical Verification

Check all passed:
TypeScript verification (no errors)
Expo production web build
Static route generation (10 routes generated)
Application launch

Final Functionality Testing

User login and logout worked successfully.

Home screen and navigation worked correctly.

Previously saved sleep entries were retrieved successfully.

Sleep statistics displayed correctly.

Sleep Environment camera functionality worked in the web environment.

Final Documentation Review

Reviewed the assignment requirements.

Verified all six reflection answers.

Verified references and AI assistance documentation.

Verified the required screenshots.

Confirmed previous commits were synchronized with GitHub.

Known Limitations

Camera testing was performed using a Windows webcam. Physical Android and iOS camera testing remains unverified.


Final Result

TypeScript verification, Expo production web build and final application testing were completed successfully. No additional errors were reported during final verification.