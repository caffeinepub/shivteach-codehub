import Map "mo:core/Map";
import List "mo:core/List";
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import CommonTypes "../types/common";
import ProblemTypes "../types/problems";
import ProblemLib "../lib/problems";

mixin (
  accessControlState : AccessControl.AccessControlState,
  problems : Map.Map<CommonTypes.ProblemId, ProblemTypes.Problem>,
  submissions : List.List<ProblemTypes.Submission>,
  nextProblemId : { var n : Nat },
  nextSubmissionId : { var n : Nat },
) {
  public query func listProblems(difficulty : ?CommonTypes.Difficulty, tag : ?Text) : async [ProblemTypes.ProblemSummary] {
    ProblemLib.listProblems(problems, difficulty, tag);
  };

  public query func getProblem(id : CommonTypes.ProblemId) : async ?ProblemTypes.Problem {
    ProblemLib.getProblem(problems, id);
  };

  public shared ({ caller }) func createProblem(req : ProblemTypes.CreateProblemRequest) : async ProblemTypes.Problem {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can create problems");
    };
    let now = Time.now();
    let problem = ProblemLib.createProblem(problems, nextProblemId.n, caller, req, now);
    nextProblemId.n += 1;
    problem;
  };

  public shared ({ caller }) func submitCode(req : ProblemTypes.SubmitCodeRequest) : async ProblemTypes.Submission {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in to submit code");
    };
    let now = Time.now();
    let sub = ProblemLib.submitCode(problems, submissions, nextSubmissionId.n, caller, req, now);
    nextSubmissionId.n += 1;
    sub;
  };

  public shared ({ caller }) func runCode(req : ProblemTypes.RunCodeRequest) : async ProblemTypes.RunCodeResult {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in to run code");
    };
    ProblemLib.runCode(problems, req);
  };

  public query ({ caller }) func getSubmissionHistory(problemId : CommonTypes.ProblemId) : async [ProblemTypes.Submission] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in to view submissions");
    };
    ProblemLib.getSubmissionHistory(submissions, caller, problemId);
  };

  public query ({ caller }) func getAllSubmissions() : async [ProblemTypes.Submission] {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can view all submissions");
    };
    submissions.toArray();
  };
};
