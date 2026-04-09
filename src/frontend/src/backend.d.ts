import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type Timestamp = bigint;
export interface TransformationOutput {
    status: bigint;
    body: Uint8Array;
    headers: Array<http_header>;
}
export interface RunCodeRequest {
    code: string;
    problemId: ProblemId;
    language: Language;
}
export interface TestCase {
    expectedOutput: string;
    input: string;
}
export interface CreateBlogRequest {
    coverImageUrl: string;
    title: string;
    content: string;
    tags: Array<string>;
}
export interface UpdateBlogRequest {
    id: BlogId;
    coverImageUrl: string;
    title: string;
    content: string;
    tags: Array<string>;
}
export interface ProblemSummary {
    id: ProblemId;
    title: string;
    difficulty: Difficulty;
    tags: Array<string>;
}
export type SubmissionId = bigint;
export interface TransformationInput {
    context: Uint8Array;
    response: http_request_result;
}
export interface BlogSummary {
    id: BlogId;
    coverImageUrl: string;
    title: string;
    likeCount: bigint;
    authorId: UserId;
    published: boolean;
    createdAt: Timestamp;
    tags: Array<string>;
    authorName: string;
}
export type BlogId = bigint;
export interface Submission {
    id: SubmissionId;
    status: SubmissionStatus;
    code: string;
    userId: UserId;
    submittedAt: Timestamp;
    problemId: ProblemId;
    passedTestCases: bigint;
    language: Language;
    totalTestCases: bigint;
}
export interface BlogPost {
    id: BlogId;
    coverImageUrl: string;
    title: string;
    content: string;
    bookmarkedBy: Array<UserId>;
    authorId: UserId;
    published: boolean;
    createdAt: Timestamp;
    tags: Array<string>;
    authorName: string;
    likedBy: Array<UserId>;
    updatedAt: Timestamp;
}
export interface ExplainCodeResponse {
    explanation: string;
}
export interface UserWithRole {
    id: UserId;
    name: string;
    joinedAt: Timestamp;
    role: string;
}
export interface SubmitCodeRequest {
    code: string;
    problemId: ProblemId;
    language: Language;
}
export interface RunCodeResult {
    output: string;
    passed: boolean;
}
export interface http_header {
    value: string;
    name: string;
}
export interface http_request_result {
    status: bigint;
    body: Uint8Array;
    headers: Array<http_header>;
}
export type UserId = Principal;
export interface AdminStats {
    totalSubmissions: bigint;
    totalUsers: bigint;
    totalBlogs: bigint;
    totalProblems: bigint;
}
export interface ExplainCodeRequest {
    question?: string;
    code: string;
    language: Language;
}
export interface Problem {
    id: ProblemId;
    testCases: Array<TestCase>;
    title: string;
    difficulty: Difficulty;
    createdAt: Timestamp;
    createdBy: UserId;
    tags: Array<string>;
    description: string;
}
export type ProblemId = bigint;
export interface UserProfileInput {
    bio: string;
    name: string;
    avatarUrl: string;
}
export interface UserProfile {
    id: UserId;
    bio: string;
    name: string;
    joinedAt: Timestamp;
    avatarUrl: string;
}
export interface CreateProblemRequest {
    testCases: Array<TestCase>;
    title: string;
    difficulty: Difficulty;
    tags: Array<string>;
    description: string;
}
export enum Difficulty {
    easy = "easy",
    hard = "hard",
    medium = "medium"
}
export enum Language {
    cpp = "cpp",
    java = "java",
    python = "python",
    javascript = "javascript"
}
export enum SubmissionStatus {
    timeLimitExceeded = "timeLimitExceeded",
    compilationError = "compilationError",
    accepted = "accepted",
    wrongAnswer = "wrongAnswer"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    bookmarkBlog(id: BlogId): Promise<void>;
    changeUserRole(userId: UserId, role: string): Promise<void>;
    createBlog(req: CreateBlogRequest): Promise<BlogPost>;
    createProblem(req: CreateProblemRequest): Promise<Problem>;
    explainCode(req: ExplainCodeRequest): Promise<ExplainCodeResponse>;
    getAdminStats(): Promise<AdminStats>;
    getAllSubmissions(): Promise<Array<Submission>>;
    getBlog(id: BlogId): Promise<BlogPost | null>;
    getBookmarkedBlogs(): Promise<Array<BlogSummary>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getProblem(id: ProblemId): Promise<Problem | null>;
    getSubmissionHistory(problemId: ProblemId): Promise<Array<Submission>>;
    getUserProfile(userId: UserId): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    likeBlog(id: BlogId): Promise<void>;
    listAllBlogsAdmin(): Promise<Array<BlogSummary>>;
    listAllUsers(): Promise<Array<UserWithRole>>;
    listBlogs(): Promise<Array<BlogSummary>>;
    listProblems(difficulty: Difficulty | null, tag: string | null): Promise<Array<ProblemSummary>>;
    publishBlog(id: BlogId, publish: boolean): Promise<void>;
    runCode(req: RunCodeRequest): Promise<RunCodeResult>;
    saveCallerUserProfile(input: UserProfileInput): Promise<UserProfile>;
    submitCode(req: SubmitCodeRequest): Promise<Submission>;
    transform(input: TransformationInput): Promise<TransformationOutput>;
    updateBlog(req: UpdateBlogRequest): Promise<BlogPost>;
}
