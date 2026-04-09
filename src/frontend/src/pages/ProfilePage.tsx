import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useActor } from "@caffeineai/core-infrastructure";
import { useQuery } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import {
  BookMarked,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  Code2,
  FileText,
  Send,
} from "lucide-react";
import { motion } from "motion/react";
import { createActor } from "../backend";
import { ProtectedRoute } from "../components/ProtectedRoute";
import { StatCard } from "../components/StatCard";
import { SubmissionTable } from "../components/SubmissionTable";
import { useAuth } from "../hooks/useAuth";
import { UserRole } from "../types";
import type { BlogSummary, Submission, UserProfile } from "../types";

// ── helpers ─────────────────────────────────────────────────────────────────

function formatJoinDate(ts: bigint): string {
  return new Date(Number(ts) / 1_000_000).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });
}

function initials(name: string): string {
  return name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

const roleBadgeClass: Record<string, string> = {
  [UserRole.admin]:
    "bg-primary/15 text-primary border-primary/25 font-semibold",
  [UserRole.user]: "bg-secondary text-secondary-foreground border-border",
  [UserRole.guest]: "bg-muted text-muted-foreground border-border",
};

const roleLabel: Record<string, string> = {
  [UserRole.admin]: "Admin",
  author: "Author",
  [UserRole.user]: "User",
  [UserRole.guest]: "Guest",
};

// ── BookmarkCard ─────────────────────────────────────────────────────────────

function BookmarkCard({ blog }: { blog: BlogSummary }) {
  return (
    <Link
      to="/blogs/$id"
      params={{ id: blog.id.toString() }}
      data-ocid="bookmark-card"
      className="flex gap-3 p-4 rounded-2xl border border-border bg-card shadow-card hover:shadow-elevated hover:border-primary/30 transition-smooth group"
    >
      {blog.coverImageUrl ? (
        <img
          src={blog.coverImageUrl}
          alt={blog.title}
          className="w-16 h-16 rounded-xl object-cover shrink-0"
        />
      ) : (
        <div className="w-16 h-16 rounded-xl bg-muted flex items-center justify-center shrink-0">
          <BookOpen size={20} className="text-muted-foreground" />
        </div>
      )}
      <div className="min-w-0 flex-1">
        <p className="font-display font-semibold text-foreground text-sm leading-snug line-clamp-2 group-hover:text-primary transition-colors">
          {blog.title}
        </p>
        <p className="text-xs text-muted-foreground mt-1">
          by {blog.authorName}
        </p>
        <div className="flex flex-wrap gap-1 mt-2">
          {blog.tags.slice(0, 3).map((tag) => (
            <Badge
              key={tag}
              variant="secondary"
              className="text-[10px] px-1.5 py-0 rounded-md"
            >
              {tag}
            </Badge>
          ))}
        </div>
      </div>
    </Link>
  );
}

// ── ProfileContent ────────────────────────────────────────────────────────────

function ProfileContent() {
  const { actor, isFetching } = useActor(createActor);
  const { role } = useAuth();

  const { data: profile, isLoading: profileLoading } =
    useQuery<UserProfile | null>({
      queryKey: ["callerProfile"],
      queryFn: async () => (actor ? actor.getCallerUserProfile() : null),
      enabled: !!actor && !isFetching,
    });

  const { data: submissions = [], isLoading: subsLoading } = useQuery<
    Submission[]
  >({
    queryKey: ["allSubmissions"],
    queryFn: async () => (actor ? actor.getAllSubmissions() : []),
    enabled: !!actor && !isFetching,
  });

  const { data: bookmarks = [], isLoading: bookmarksLoading } = useQuery<
    BlogSummary[]
  >({
    queryKey: ["bookmarkedBlogs"],
    queryFn: async () => (actor ? actor.getBookmarkedBlogs() : []),
    enabled: !!actor && !isFetching,
  });

  // Derived stats
  const attempted = new Set(submissions.map((s) => s.problemId.toString()))
    .size;
  const solved = new Set(
    submissions
      .filter((s) => s.status === "accepted")
      .map((s) => s.problemId.toString()),
  ).size;

  if (profileLoading) {
    return (
      <div className="p-6 space-y-5 max-w-2xl mx-auto">
        <div className="flex items-center gap-4">
          <Skeleton className="w-20 h-20 rounded-2xl" />
          <div className="space-y-2 flex-1">
            <Skeleton className="h-6 w-48" />
            <Skeleton className="h-4 w-32" />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {["sp-1", "sp-2", "sp-3", "sp-4"].map((id) => (
            <Skeleton key={id} className="h-20 rounded-2xl" />
          ))}
        </div>
      </div>
    );
  }

  const displayName = profile?.name ?? "Anonymous";

  return (
    <div className="max-w-2xl mx-auto px-4 py-6 space-y-6">
      {/* ── Profile Header ── */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="flex items-start gap-4 p-5 rounded-2xl bg-card border border-border shadow-card"
        data-ocid="profile-header"
      >
        <Avatar className="w-20 h-20 rounded-2xl shrink-0">
          <AvatarImage src={profile?.avatarUrl} alt={displayName} />
          <AvatarFallback className="rounded-2xl text-lg font-display font-bold bg-primary/15 text-primary">
            {initials(displayName)}
          </AvatarFallback>
        </Avatar>

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 flex-wrap">
            <h1 className="text-xl font-display font-bold text-foreground truncate">
              {displayName}
            </h1>
            <Badge
              variant="outline"
              className={`text-xs rounded-lg capitalize ${roleBadgeClass[role] ?? roleBadgeClass[UserRole.user]}`}
            >
              {roleLabel[role] ?? role}
            </Badge>
          </div>

          {profile?.bio && (
            <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
              {profile.bio}
            </p>
          )}

          {profile?.joinedAt != null && (
            <div className="flex items-center gap-1.5 mt-2 text-xs text-muted-foreground">
              <CalendarDays size={13} />
              <span>Joined {formatJoinDate(profile.joinedAt)}</span>
            </div>
          )}
        </div>
      </motion.div>

      {/* ── Stat Cards ── */}
      <div className="grid grid-cols-2 gap-3" data-ocid="profile-stats">
        <StatCard
          label="Problems Attempted"
          value={attempted}
          icon={Code2}
          accent="primary"
          delay={0.05}
        />
        <StatCard
          label="Problems Solved"
          value={solved}
          icon={CheckCircle2}
          accent="success"
          delay={0.1}
        />
        <StatCard
          label="Total Submissions"
          value={submissions.length}
          icon={Send}
          accent="warning"
          delay={0.15}
        />
        <StatCard
          label="Articles Bookmarked"
          value={bookmarks.length}
          icon={BookMarked}
          accent="danger"
          delay={0.2}
        />
      </div>

      {/* ── Tabs ── */}
      <Tabs defaultValue="overview" data-ocid="profile-tabs">
        <TabsList className="w-full rounded-xl bg-muted p-1 mb-4">
          <TabsTrigger
            value="overview"
            className="flex-1 rounded-lg text-sm data-[state=active]:bg-card data-[state=active]:shadow-card"
            data-ocid="tab-overview"
          >
            Overview
          </TabsTrigger>
          <TabsTrigger
            value="bookmarks"
            className="flex-1 rounded-lg text-sm data-[state=active]:bg-card data-[state=active]:shadow-card"
            data-ocid="tab-bookmarks"
          >
            <BookMarked size={14} className="mr-1.5" />
            Bookmarks
          </TabsTrigger>
          <TabsTrigger
            value="submissions"
            className="flex-1 rounded-lg text-sm data-[state=active]:bg-card data-[state=active]:shadow-card"
            data-ocid="tab-submissions"
          >
            <FileText size={14} className="mr-1.5" />
            Submissions
          </TabsTrigger>
        </TabsList>

        {/* Overview */}
        <TabsContent value="overview" className="mt-0 space-y-4">
          <div className="rounded-2xl border border-border bg-card shadow-card p-5">
            <h3 className="font-display font-semibold text-foreground mb-3 text-sm uppercase tracking-wide text-muted-foreground">
              Activity Summary
            </h3>
            <div className="space-y-3">
              {[
                {
                  label: "Acceptance Rate",
                  value:
                    submissions.length > 0
                      ? `${Math.round((solved / attempted) * 100)}%`
                      : "—",
                },
                {
                  label: "Languages Used",
                  value: [...new Set(submissions.map((s) => s.language))]
                    .length,
                },
                {
                  label: "Recent Activity",
                  value:
                    submissions.length > 0
                      ? new Date(
                          Number(
                            submissions.sort(
                              (a, b) =>
                                Number(b.submittedAt) - Number(a.submittedAt),
                            )[0].submittedAt,
                          ) / 1_000_000,
                        ).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                        })
                      : "No activity",
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-center justify-between py-2 border-b border-border last:border-0"
                >
                  <span className="text-sm text-muted-foreground">
                    {item.label}
                  </span>
                  <span className="text-sm font-semibold text-foreground">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Recent submissions preview */}
          {submissions.length > 0 && (
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-display font-semibold text-foreground text-sm">
                  Recent Submissions
                </h3>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="text-xs text-primary hover:text-primary"
                  data-ocid="view-all-submissions-btn"
                  onClick={() => {
                    const tab = document.querySelector<HTMLButtonElement>(
                      '[data-ocid="tab-submissions"]',
                    );
                    tab?.click();
                  }}
                >
                  View all
                </Button>
              </div>
              <SubmissionTable
                submissions={submissions.slice(0, 3)}
                isLoading={subsLoading}
              />
            </div>
          )}
        </TabsContent>

        {/* Bookmarks */}
        <TabsContent
          value="bookmarks"
          className="mt-0"
          data-ocid="bookmarks-tab"
        >
          {bookmarksLoading ? (
            <div className="space-y-3">
              {["bk-1", "bk-2", "bk-3"].map((id) => (
                <Skeleton key={id} className="h-24 rounded-2xl" />
              ))}
            </div>
          ) : bookmarks.length === 0 ? (
            <div
              className="flex flex-col items-center justify-center py-16 gap-3 text-center"
              data-ocid="bookmarks-empty"
            >
              <div className="w-14 h-14 rounded-2xl bg-muted flex items-center justify-center">
                <BookMarked size={24} className="text-muted-foreground" />
              </div>
              <p className="text-base font-display font-semibold text-foreground">
                No bookmarks yet
              </p>
              <p className="text-sm text-muted-foreground max-w-xs">
                Bookmark articles while reading to save them here.
              </p>
              <Link to="/blogs">
                <Button type="button" size="sm" data-ocid="explore-blogs-btn">
                  Explore Blog
                </Button>
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {bookmarks.map((blog) => (
                <BookmarkCard key={blog.id.toString()} blog={blog} />
              ))}
            </div>
          )}
        </TabsContent>

        {/* Submissions */}
        <TabsContent
          value="submissions"
          className="mt-0"
          data-ocid="submissions-tab"
        >
          <SubmissionTable submissions={submissions} isLoading={subsLoading} />
        </TabsContent>
      </Tabs>
    </div>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────

export default function ProfilePage() {
  return (
    <ProtectedRoute requireAuth>
      <ProfileContent />
    </ProtectedRoute>
  );
}
