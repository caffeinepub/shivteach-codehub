import Map "mo:core/Map";
import List "mo:core/List";
import Time "mo:core/Time";
import Principal "mo:core/Principal";
import AccessControl "mo:caffeineai-authorization/access-control";
import MixinAuthorization "mo:caffeineai-authorization/MixinAuthorization";
import CommonTypes "types/common";
import UserTypes "types/users";
import ProblemTypes "types/problems";
import ProblemLib "lib/problems";
import BlogLib "lib/blogs";
import ProblemsApi "mixins/problems-api";
import BlogsApi "mixins/blogs-api";
import UsersApi "mixins/users-api";
import AiApi "mixins/ai-api";

actor {
  // Access control (authorization extension)
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // User profiles
  let profiles = Map.empty<CommonTypes.UserId, UserTypes.UserProfile>();

  // Coding problems & submissions
  let problems = Map.empty<CommonTypes.ProblemId, ProblemTypes.Problem>();
  let submissions = List.empty<ProblemTypes.Submission>();
  let nextProblemId : { var n : Nat } = { var n = 0 };
  let nextSubmissionId : { var n : Nat } = { var n = 0 };

  // Blog posts
  let blogs = Map.empty<CommonTypes.BlogId, BlogLib.BlogInternal>();
  let nextBlogId : { var n : Nat } = { var n = 0 };

  // Seed sample content on first deploy (when stores are empty)
  let seedPrincipal = Principal.fromText("2vxsx-fae"); // anonymous as system author
  let now = Time.now();
  if (problems.size() == 0) {
    nextProblemId.n := ProblemLib.seedProblems(problems, 0, seedPrincipal, now);
  };
  if (blogs.size() == 0) {
    nextBlogId.n := BlogLib.seedBlogs(blogs, 0, seedPrincipal, now);
  };

  // Mixins
  include ProblemsApi(accessControlState, problems, submissions, nextProblemId, nextSubmissionId);
  include BlogsApi(accessControlState, blogs, nextBlogId, profiles);
  include UsersApi(accessControlState, profiles, problems, submissions, blogs);
  include AiApi(accessControlState);
};
