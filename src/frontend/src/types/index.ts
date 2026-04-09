export type {
  AdminStats,
  BlogId,
  BlogPost,
  BlogSummary,
  CreateBlogRequest,
  CreateProblemRequest,
  ExplainCodeRequest,
  ExplainCodeResponse,
  Problem,
  ProblemId,
  ProblemSummary,
  RunCodeRequest,
  RunCodeResult,
  Submission,
  SubmissionId,
  SubmitCodeRequest,
  TestCase,
  Timestamp,
  UpdateBlogRequest,
  UserProfile,
  UserProfileInput,
  UserId,
  UserWithRole,
} from "../backend";

export { Difficulty, Language, SubmissionStatus, UserRole } from "../backend";

export type NavItem = {
  label: string;
  href: string;
  icon: string;
  roles?: Array<"admin" | "author" | "user" | "guest">;
};

export type AppTheme = "light" | "dark" | "system";
