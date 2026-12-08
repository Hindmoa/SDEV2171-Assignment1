# Assignment 4: Device Hardware Integration and Final App Polish

## Overview

This assignment extends the Sleep Tracker application from Assignments 1 to 3.

Students will add one hardware-based feature that meaningfully supports the sleep-tracking experience.

The goal is to demonstrate that students can:

- Request and handle device permissions where required.
- Access device hardware using React Native and Expo.
- Capture or read hardware-based data.
- Display meaningful results in the application.
- Explain the feature's user value, limitations, and privacy considerations.

## Scope and Boundaries

This assignment assesses:

- Module 6: Device Features and Hardware Integration
- Module 7: Final Project Completion and Submission

Out of scope:

- Medical or diagnostic claims.
- Clinical sleep analysis or sleep disorder detection.
- Background sleep monitoring.
- Advanced machine learning.
- Additional hardware features beyond the approved choice unless approved.

## Learning Outcomes Assessed

- CO3: Integrate advanced features such as state management, authentication, and web services into mobile applications.
- CO4: Integrate device hardware components into mobile applications and manage associated permissions.

## Using the Backend

Assignment 4 continues using the authenticated backend pattern established in Assignment 3.

Students should:

- Continue using login and authenticated app access.
- Continue using protected `/sleep-entries` requests wherever sleep-record data is needed.
- Keep backend-backed sleep-entry creation and record display working while adding the hardware feature.

The hardware feature itself does not require a separate backend endpoint. 

## Existing Application Requirements

The application must continue to support:

- Registration and login.
- Logout.
- Authenticated app access.
- Protected sleep-record API access.
- Sleep-entry creation through the backend.
- Displaying previously saved sleep entries.
- Shared sleep-record state management.
- Navigation between application screens.

## What You Will Build

Students add one approved hardware option:

1. Movement or motion context using the accelerometer or gyroscope.
2. Voice-note capture or a simple audio-level check using the microphone.
3. Camera-based documentation of the sleep environment.
4. Daytime activity context using the pedometer.

## Minimum Required Implementation

At minimum:

- The user can access the hardware feature from within the authenticated application.
- The application requests and handles permissions where required.
- The selected hardware feature reads, records, captures, or samples device data.
- The application displays a meaningful result based on the hardware data.
- The result is connected to the sleep-tracking context.
- The application handles unavailable permissions or hardware errors gracefully.
- Existing authentication and sleep-entry functionality continue to work.

## Theme-Specific Framing

The feature should feel connected to sleep tracking rather than presented as a detached hardware demonstration.

Examples:

- Camera to capture an image of the sleeping environment, such as bedroom lighting or room setup.
- Microphone to record a short sleep-related voice note or measure a simple audio-level reading as environmental context.
- Pedometer to display daytime activity information alongside sleep records.
- Motion sampling to demonstrate movement intensity during a short sample period.

These features should provide additional context for the user's sleep records. They should not be presented as medically accurate sleep measurements.

## Hardware Option Details

Choose one option and make it part of the authenticated sleep-tracking experience.

### Option 1: Movement or Motion Context

Use the accelerometer or gyroscope to start and stop a short sample, display readings or a collected result, and classify simple movement intensity such as low, moderate, or high.

Explain how the collected movement information could provide additional context for a sleep-tracking application.

The application does not need to detect sleep stages, diagnose sleep disorders, or continuously monitor movement during sleep.

### Option 2: Voice-Note Capture or Audio-Level Check

Choose one of the following microphone features:

- **Voice-note capture:** Record a short sleep-related note and show evidence that the recording was captured, such as its duration, playback control, or saved recording reference.
- **Audio-level check:** Sample a clearly identified audio property, such as microphone amplitude or volume level, for a short period and show the measured value. You may label the sample using a simple documented threshold (for example, quiet or noisy).

Request microphone permission, show the captured or measured result, and explain its use in a sleep-tracking application, such as recording a bedtime reflection or providing environmental noise context.

Do not make diagnostic, surveillance, or medically accurate sleep-quality claims.

### Option 3: Camera-Based Sleep Environment Documentation

Use the camera to capture an image of the user's sleep environment, such as bedroom lighting, room arrangement, or other environmental conditions.

Request camera permission, show the captured result, and explain how documenting the sleep environment could provide additional context alongside a sleep entry.

For example, a user could capture an image of their bedroom setup when recording their sleep entry.

### Option 4: Daytime Activity Context

Use the pedometer to read and display step or activity data.

Request or check permission where required and present the result as additional context alongside the user's sleep records.

For example, users could view their daytime step count alongside their recorded sleep duration.

The application does not need to prove a relationship between physical activity and sleep quality.

## Functional Requirements

### 1. Hardware Feature Screen or Section

The application must include a dedicated screen or clearly identifiable section for the selected hardware feature.

It must:

- Describe the purpose of the feature.
- Provide controls to start, capture, sample, or view the hardware data.
- Display the result clearly.
- Explain how the result relates to sleep tracking.

### 2. Permission Handling

If the selected option requires permission, the application must:

- Request permission before accessing the hardware.
- Display helpful feedback if permission is denied.
- Avoid crashing if permission is unavailable or denied.

### 3. Hardware Data Collection

The application must demonstrate actual hardware interaction rather than static placeholder behaviour.

### 4. User-Facing Interpretation

The application must translate hardware output into a result the user can understand in the context of sleep tracking.

Examples:

- Image captured successfully to document the sleeping environment.
- Short voice note recorded for a bedtime reflection.
- Quiet or noisy environmental audio-level reading.
- Daytime step count displayed alongside a sleep record.
- Moderate movement detected during a short sample.

### 5. Integration with Existing Application

The hardware feature must feel like part of the existing Sleep Tracker application.

Authenticated users must be able to access it, existing navigation and backend-backed sleep-record functionality must continue to work, and the result must not be presented as an isolated hardware demonstration.

## Optional Extension: Save Hardware Result

For an additional challenge, students may associate the hardware result with a sleep entry or persist it through an approved extension.

This is **not required** for the minimum assignment requirements.

## State Management Expectations

Use state to manage:

- Permission status.
- Whether the feature is active.
- Collected hardware data.
- Calculated or interpreted results.
- Loading and error states.

Screen-level state is sufficient when the result is not shared. Use the shared-state approach from class if the result needs to be accessed across multiple screens.

## Implementation Expectations

The application will be evaluated by running it and confirming that:

- The Assignment 3 authenticated workflow still works.
- The hardware feature is reachable.
- Permissions and errors are handled appropriately.
- Actual device data is used.
- The displayed result is meaningful in the sleep-tracking context.

## Technical Constraints

- Continue using **React Native with Expo** and the application from Assignments 1 through 3.
- Choose one approved hardware option and use tools, APIs, and patterns demonstrated or approved in class.
- The feature should work on iOS and Android where supported by the selected Expo API.
- Do not add medical or diagnostic claims, background monitoring, unapproved native modules, or additional hardware features unless approved.

## Validation and Self-Checking

Before submitting, confirm that:

- The application runs successfully and authenticated users can access it.
- Existing authentication and sleep-entry functionality still works.
- The hardware feature is reachable from the application UI.
- Required permissions are requested and denied permissions do not crash the application.
- Actual hardware data is captured, sampled, recorded, or read.
- The result is displayed clearly and connected to sleep tracking.
- No runtime errors occur during normal use.

## Evaluation Criteria

> Submissions must build and run in order to be graded. A submission that does not build or run may receive a grade of zero.

Evaluation is based primarily on observable runtime behaviour. Demonstrate incremental development through regular, meaningful commits, document external resources, and be prepared to explain your code.

| Category | Marks | Description |
|---|---:|---|
| Hardware Integration | 5 | The selected feature accesses actual hardware and produces a meaningful result. |
| Permission and Error Handling | 3 | Required permissions are requested and unavailable or denied access is handled gracefully. |
| Sleep Tracker Integration | 4 | The feature is integrated into the authenticated application and supports the sleep-tracking context. |
| Existing App Functionality | 2 | Authentication, navigation, and sleep-entry functionality continue to work. |
| Project Structure and Component Use | 1 | Screens, hardware logic, and reusable components are clearly organized. |
| Reflection | 5 | Reflection demonstrates understanding of the feature, limitations, privacy, and implementation decisions. |

**Total: 20 marks**

## Tips for Success

- Choose the hardware option that fits your application and current comfort level.
- Implement permission handling before building the full feature.
- Test on a real device if the emulator does not support the selected hardware well.
- Keep interpretation simple, user-facing, and connected to sleep tracking.
- Avoid presenting collected data as medically accurate sleep information.
- Commit each meaningful milestone.

## Submission Checklist

Before submitting, confirm that:

- The application runs without errors.
- Authentication and navigation work correctly.
- Sleep entries can still be created and displayed.
- The hardware feature works as expected.
- Commits show incremental progress.
- The reflection is complete.

