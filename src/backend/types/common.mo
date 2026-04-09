module {
  public type UserId = Principal;
  public type Timestamp = Int;
  public type ProblemId = Nat;
  public type BlogId = Nat;
  public type SubmissionId = Nat;

  public type Difficulty = {
    #easy;
    #medium;
    #hard;
  };

  public type Language = {
    #cpp;
    #java;
    #python;
    #javascript;
  };

  public type SubmissionStatus = {
    #accepted;
    #wrongAnswer;
    #timeLimitExceeded;
    #compilationError;
  };

  public type AdminStats = {
    totalUsers : Nat;
    totalProblems : Nat;
    totalBlogs : Nat;
    totalSubmissions : Nat;
  };
};
