import Common "common";

module {
  public type TestCase = {
    input : Text;
    expectedOutput : Text;
  };

  public type Problem = {
    id : Common.ProblemId;
    title : Text;
    description : Text;
    difficulty : Common.Difficulty;
    tags : [Text];
    testCases : [TestCase];
    createdBy : Common.UserId;
    createdAt : Common.Timestamp;
  };

  public type ProblemSummary = {
    id : Common.ProblemId;
    title : Text;
    difficulty : Common.Difficulty;
    tags : [Text];
  };

  public type CreateProblemRequest = {
    title : Text;
    description : Text;
    difficulty : Common.Difficulty;
    tags : [Text];
    testCases : [TestCase];
  };

  public type Submission = {
    id : Common.SubmissionId;
    problemId : Common.ProblemId;
    userId : Common.UserId;
    language : Common.Language;
    code : Text;
    status : Common.SubmissionStatus;
    passedTestCases : Nat;
    totalTestCases : Nat;
    submittedAt : Common.Timestamp;
  };

  public type SubmitCodeRequest = {
    problemId : Common.ProblemId;
    language : Common.Language;
    code : Text;
  };

  public type RunCodeRequest = {
    problemId : Common.ProblemId;
    language : Common.Language;
    code : Text;
  };

  public type RunCodeResult = {
    output : Text;
    passed : Bool;
  };
};
