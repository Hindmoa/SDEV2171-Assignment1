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