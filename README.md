# VRJobRec — Digital Recruitment Assessment Prototype

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react) ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript) ![Material UI](https://img.shields.io/badge/Material_UI-5-007FFF?logo=mui) ![Firebase](https://img.shields.io/badge/Firebase-SDK-FFCA28?logo=firebase)

## Project purpose

VRJobRec explores a web-based recruitment experience combining applicant dashboards, technical quiz interfaces and recorded interview interactions. The goal is to bring candidate assessment activities into a common interface; it is a research prototype, not a validated automated hiring system.

## Implemented interfaces

- Dashboard, applicant listing and profile routes.
- Sample Java multiple-choice questions (static content).
- VR Test screen with webcam and microphone capture, browser MediaRecorder, video preview and local download.
- Microsoft Teams meeting link opening in a separate browser tab.
- React Material UI dashboard components and navigation.

## Architecture

```mermaid
flowchart TD
  U[Recruiter or candidate] --> UI[React dashboard]
  UI --> A[Applicant and profile interfaces]
  UI --> Q[Static technical quiz]
  UI --> V[VR Test interface]
  V --> W[Browser webcam and microphone]
  W --> M[MediaRecorder]
  M --> D[Local video preview and download]
  V --> T[External Teams meeting link]
```

## Repository structure

| Path | Purpose |
| --- | --- |
| Client/ | Main React application and package manifest |
| Client/src/routes.js | Dashboard navigation and routes |
| Client/src/layouts/Quiz/ | Sample quiz interface |
| Client/src/layouts/vrtest/ | Interview recording interface |
| client/src/services/ | Additional service modules, including Teams and analysis placeholders |

## Technology and setup

React 18.2, Material UI 5.12, React Router 6, react-webcam, browser MediaRecorder and Create React App scripts. Firebase SDK is declared as a dependency; an operational backend is not established by the inspected files.

```bash
cd Client
npm install
npm start
```

Other scripts: npm run build and npm test. Camera and microphone access require browser permission and a suitable secure context. The repository contains both Client/ and client/ paths, which may collide on case-insensitive Windows filesystems; reconcile these paths and missing imports before attempting a build.

## Limitations and responsible use

No functioning VR simulation, automated body-language analysis, validated scoring or hiring decision engine was established from the inspected code. The body-language service is empty. Webcam recording and meeting-link opening are prototype interfaces, not proof of a production integration. Obtain informed consent for recordings, minimize retention and restrict access. Do not use appearance, body language or inferred traits to rank candidates. Build and runtime behavior were not tested.

## Attribution

The interface uses Creative Tim Material Dashboard 2 React. See [Client/LICENSE.md](Client/LICENSE.md) and the original template documentation. Template logos are not presented as original VRJobRec branding.
