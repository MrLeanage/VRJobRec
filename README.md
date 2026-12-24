# VRJobRec — Digital Recruitment Assessment Prototype

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react) ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript) ![Material UI](https://img.shields.io/badge/Material_UI-5-007FFF?logo=mui) 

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
| client/ | Main React application and package manifest |
| client/src/routes.js | Recruiter navigation and routes |
| client/src/candidateRoutes.js | Candidate navigation and routes |
| client/src/layouts/recruiter-dashboard/ | Recruiter dashboard |
| client/src/layouts/candidate-dashboard/ | Candidate dashboard |
| client/src/layouts/quiz/ | Sample quiz interface and question components |
| client/src/layouts/vr-test/ | Interview recording interface |
| client/src/services/teams/ | Teams meeting helper |
| client/src/services/video/ | Video recording helper |
| client/src/services/analyze-body-language/ | Empty research placeholder |

## Technology and setup

React 18.2, Material UI 5.12, React Router 6, react-webcam, browser MediaRecorder and Create React App scripts. This repository contains a frontend only. The Firebase SDK is declared as a dependency but is not imported by the application. There is no implemented backend server, database integration or server-side API.

```bash
cd client
npm install
npm start
```

Other scripts: npm run build and npm test. Camera and microphone access require browser permission and a suitable secure context. The client source and supporting service modules are consolidated under a single lowercase `client/` directory. Feature directories use lowercase kebab-case; React component directories use PascalCase. The existing browser routes (including `/quiz`, `/vrtest` and `/candidate-dashboard`) are unchanged.

## Validation

```bash
cd client
npm test -- --watchAll=false
npm run build
```

The routing regression tests protect existing URLs and the renamed route and service modules.

## Limitations and responsible use

No functioning VR simulation, automated body-language analysis, validated scoring or hiring decision engine was established from the inspected code. The body-language service is empty. Webcam recording and meeting-link opening are prototype interfaces, not proof of a production integration. Obtain informed consent for recordings, minimize retention and restrict access. Do not use appearance, body language or inferred traits to rank candidates. The production build and four routing regression tests passed after the directory refactor. Interactive camera and microphone behavior still requires a manual browser smoke test.

## Attribution

The interface uses Creative Tim Material Dashboard 2 React. See [client/LICENSE.md](client/LICENSE.md) and the original template documentation. Template logos are not presented as original VRJobRec branding.
