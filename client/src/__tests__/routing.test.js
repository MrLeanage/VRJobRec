import routes from "routes";
import candidateRoutes from "candidateRoutes";
import RecruiterDashboard from "layouts/recruiter-dashboard";
import CandidateDashboard from "layouts/candidate-dashboard";
import Quiz from "layouts/quiz";
import VrTest from "layouts/vr-test";
import { openTeamsMeeting } from "services/teams/teamsService";
import { startRecording, stopRecording, saveVideo } from "services/video/videoService";

describe("routing and renamed modules", () => {
  it("preserves the recruiter route URLs", () => {
    expect(routes.map(({ route }) => route)).toEqual([
      "/dashboard", "/applicant", "/profile", "/quiz", "/vrtest",
    ]);
  });

  it("preserves the candidate route URLs", () => {
    expect(candidateRoutes.map(({ route }) => route)).toEqual([
      "/dashboard", "/candidate-dashboard", "/applicant", "/quiz", "/notifications", "/profile",
    ]);
  });

  it("keeps the existing route-to-component associations", () => {
    expect(routes.find(({ route }) => route === "/dashboard").component.type).toBe(RecruiterDashboard);
    expect(routes.find(({ route }) => route === "/quiz").component.type).toBe(Quiz);
    expect(routes.find(({ route }) => route === "/vrtest").component.type).toBe(VrTest);
    expect(candidateRoutes.find(({ route }) => route === "/dashboard").component.type).toBe(RecruiterDashboard);
    expect(candidateRoutes.find(({ route }) => route === "/candidate-dashboard").component.type).toBe(CandidateDashboard);
    expect(candidateRoutes.find(({ route }) => route === "/quiz").component.type).toBe(Quiz);
  });

  it("preserves the renamed service module exports", () => {
    [openTeamsMeeting, startRecording, stopRecording, saveVideo].forEach((fn) => {
      expect(typeof fn).toBe("function");
    });
  });
});
