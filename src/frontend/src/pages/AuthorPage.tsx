import { ProtectedRoute } from "@/components/ProtectedRoute";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { BookOpen, Code2, Edit3, EyeOff, Globe, Plus, X } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { createActor } from "../backend";
import { BlogForm } from "../components/BlogForm";
import { DifficultyBadge } from "../components/DifficultyBadge";
import { ProblemForm } from "../components/ProblemForm";
import { useAuth } from "../hooks/useAuth";
import type {
  BlogSummary,
  CreateBlogRequest,
  CreateProblemRequest,
  ProblemSummary,
  UpdateBlogRequest,
} from "../types";
import type { Difficulty } from "../types";

type DrawerMode =
  | { type: "none" }
  | { type: "createBlog" }
  | { type: "editBlog"; blog: BlogSummary }
  | { type: "createProblem" }
  | { type: "editProblem"; problem: ProblemSummary };

function difficultyBadge(d: Difficulty) {
  return <DifficultyBadge difficulty={d} />;
}

function BlogRow({
  blog,
  onEdit,
  onToggle,
  toggling,
}: {
  blog: BlogSummary;
  onEdit: () => void;
  onToggle: () => void;
  toggling: boolean;
}) {
  return (
    <div
      className="flex items-center gap-3 p-4 rounded-xl bg-card border border-border shadow-card hover:border-primary/30 transition-smooth animate-slide-up"
      data-ocid="author-blog-row"
    >
      {blog.coverImageUrl ? (
        <img
          src={blog.coverImageUrl}
          alt={blog.title}
          className="w-14 h-14 rounded-lg object-cover shrink-0"
        />
      ) : (
        <div className="w-14 h-14 rounded-lg bg-muted flex items-center justify-center shrink-0">
          <BookOpen size={22} className="text-muted-foreground" />
        </div>
      )}
      <div className="flex-1 min-w-0">
        <p className="font-display font-semibold text-foreground text-sm truncate">
          {blog.title}
        </p>
        <div className="flex items-center gap-2 mt-1 flex-wrap">
          {blog.published ? (
            <Badge className="text-xs bg-primary/15 text-primary border-primary/30">
              Published
            </Badge>
          ) : (
            <Badge variant="outline" className="text-xs text-muted-foreground">
              Draft
            </Badge>
          )}
          {blog.tags.slice(0, 2).map((t) => (
            <span key={t} className="text-xs text-muted-foreground">
              #{t}
            </span>
          ))}
        </div>
      </div>
      <div className="flex items-center gap-2 shrink-0">
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="h-8 px-3 text-xs rounded-lg"
          onClick={onEdit}
          data-ocid="author-blog-edit-btn"
        >
          <Edit3 size={13} className="mr-1" />
          Edit
        </Button>
        <Button
          type="button"
          variant="outline"
          size="sm"
          className={`h-8 px-3 text-xs rounded-lg transition-smooth ${
            blog.published
              ? "text-destructive border-destructive/30 hover:bg-destructive/10"
              : "text-primary border-primary/30 hover:bg-primary/10"
          }`}
          onClick={onToggle}
          disabled={toggling}
          data-ocid="author-blog-toggle-btn"
        >
          {blog.published ? (
            <EyeOff size={13} className="mr-1" />
          ) : (
            <Globe size={13} className="mr-1" />
          )}
          {blog.published ? "Unpublish" : "Publish"}
        </Button>
      </div>
    </div>
  );
}

function ProblemRow({
  problem,
  onEdit,
}: {
  problem: ProblemSummary;
  onEdit: () => void;
}) {
  return (
    <div
      className="flex items-center gap-3 p-4 rounded-xl bg-card border border-border shadow-card hover:border-primary/30 transition-smooth animate-slide-up"
      data-ocid="author-problem-row"
    >
      <div className="w-12 h-12 rounded-lg bg-muted flex items-center justify-center shrink-0">
        <Code2 size={20} className="text-muted-foreground" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-display font-semibold text-foreground text-sm truncate">
          {problem.title}
        </p>
        <div className="flex items-center gap-2 mt-1 flex-wrap">
          {difficultyBadge(problem.difficulty)}
          {problem.tags.slice(0, 3).map((t) => (
            <span key={t} className="text-xs text-muted-foreground">
              #{t}
            </span>
          ))}
        </div>
      </div>
      <Button
        type="button"
        variant="outline"
        size="sm"
        className="h-8 px-3 text-xs rounded-lg shrink-0"
        onClick={onEdit}
        data-ocid="author-problem-edit-btn"
      >
        <Edit3 size={13} className="mr-1" />
        Edit
      </Button>
    </div>
  );
}

function AuthorContent() {
  const { actor, isFetching: actorFetching } = useActor(createActor);
  const queryClient = useQueryClient();
  const { isAuthor } = useAuth();
  const [drawer, setDrawer] = useState<DrawerMode>({ type: "none" });

  const { data: blogs = [], isLoading: blogsLoading } = useQuery<BlogSummary[]>(
    {
      queryKey: ["authorBlogs"],
      queryFn: async () => {
        if (!actor) return [];
        return actor.listAllBlogsAdmin();
      },
      enabled: !!actor && !actorFetching,
    },
  );

  const { data: problems = [], isLoading: problemsLoading } = useQuery<
    ProblemSummary[]
  >({
    queryKey: ["authorProblems"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listProblems(null, null);
    },
    enabled: !!actor && !actorFetching,
  });

  const toggleMutation = useMutation({
    mutationFn: async ({ id, publish }: { id: bigint; publish: boolean }) => {
      if (!actor) throw new Error("No actor");
      await actor.publishBlog(id, publish);
    },
    onSuccess: (_, { publish }) => {
      queryClient.invalidateQueries({ queryKey: ["authorBlogs"] });
      toast.success(publish ? "Blog published!" : "Blog unpublished.");
    },
    onError: () => toast.error("Failed to toggle publish status."),
  });

  const createBlogMutation = useMutation({
    mutationFn: async (req: CreateBlogRequest) => {
      if (!actor) throw new Error("No actor");
      return actor.createBlog(req);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["authorBlogs"] });
      setDrawer({ type: "none" });
      toast.success("Blog saved as draft!");
    },
    onError: () => toast.error("Failed to save blog."),
  });

  const updateBlogMutation = useMutation({
    mutationFn: async (req: UpdateBlogRequest) => {
      if (!actor) throw new Error("No actor");
      return actor.updateBlog(req);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["authorBlogs"] });
      setDrawer({ type: "none" });
      toast.success("Blog updated!");
    },
    onError: () => toast.error("Failed to update blog."),
  });

  const createProblemMutation = useMutation({
    mutationFn: async (req: CreateProblemRequest) => {
      if (!actor) throw new Error("No actor");
      return actor.createProblem(req);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["authorProblems"] });
      setDrawer({ type: "none" });
      toast.success("Problem created!");
    },
    onError: () => toast.error("Failed to create problem."),
  });

  if (!isAuthor) {
    return (
      <div
        className="flex flex-col items-center justify-center gap-4 py-20 text-center"
        data-ocid="author-access-denied"
      >
        <div className="w-16 h-16 rounded-2xl bg-destructive/10 flex items-center justify-center">
          <Code2 size={28} className="text-destructive" />
        </div>
        <h2 className="text-xl font-display font-semibold text-foreground">
          Author access required
        </h2>
        <p className="text-muted-foreground text-sm max-w-xs">
          Only Authors and Admins can access the Author Studio.
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-6 space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-display font-bold text-foreground">
            Author Studio
          </h1>
          <p className="text-muted-foreground text-sm mt-0.5">
            Create and manage your content
          </p>
        </div>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="blogs" className="w-full">
        <TabsList className="w-full rounded-xl bg-muted p-1 h-auto gap-1">
          <TabsTrigger
            value="blogs"
            className="flex-1 rounded-lg text-sm font-medium data-[state=active]:bg-card data-[state=active]:shadow-card data-[state=active]:text-foreground transition-smooth"
            data-ocid="author-tab-blogs"
          >
            <BookOpen size={15} className="mr-1.5" />
            My Blogs
          </TabsTrigger>
          <TabsTrigger
            value="problems"
            className="flex-1 rounded-lg text-sm font-medium data-[state=active]:bg-card data-[state=active]:shadow-card data-[state=active]:text-foreground transition-smooth"
            data-ocid="author-tab-problems"
          >
            <Code2 size={15} className="mr-1.5" />
            My Problems
          </TabsTrigger>
        </TabsList>

        {/* Blogs Tab */}
        <TabsContent value="blogs" className="mt-4 space-y-3">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              {blogs.length} article{blogs.length !== 1 ? "s" : ""}
            </p>
            <Button
              type="button"
              size="sm"
              className="rounded-xl h-9 px-4 text-sm font-medium"
              onClick={() => setDrawer({ type: "createBlog" })}
              data-ocid="author-create-blog-btn"
            >
              <Plus size={15} className="mr-1.5" />
              New Article
            </Button>
          </div>

          {blogsLoading ? (
            <div className="space-y-3">
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-20 w-full rounded-xl" />
              ))}
            </div>
          ) : blogs.length === 0 ? (
            <div
              className="flex flex-col items-center gap-3 py-14 text-center"
              data-ocid="author-blogs-empty"
            >
              <div className="w-14 h-14 rounded-2xl bg-muted flex items-center justify-center">
                <BookOpen size={24} className="text-muted-foreground" />
              </div>
              <p className="font-display font-semibold text-foreground">
                No articles yet
              </p>
              <p className="text-muted-foreground text-sm">
                Create your first article to share knowledge.
              </p>
              <Button
                type="button"
                size="sm"
                className="rounded-xl mt-1"
                onClick={() => setDrawer({ type: "createBlog" })}
                data-ocid="author-blogs-empty-cta"
              >
                <Plus size={14} className="mr-1.5" /> Write first article
              </Button>
            </div>
          ) : (
            <div className="space-y-3">
              {blogs.map((blog) => (
                <BlogRow
                  key={String(blog.id)}
                  blog={blog}
                  onEdit={() => setDrawer({ type: "editBlog", blog })}
                  onToggle={() =>
                    toggleMutation.mutate({
                      id: blog.id,
                      publish: !blog.published,
                    })
                  }
                  toggling={toggleMutation.isPending}
                />
              ))}
            </div>
          )}
        </TabsContent>

        {/* Problems Tab */}
        <TabsContent value="problems" className="mt-4 space-y-3">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              {problems.length} problem{problems.length !== 1 ? "s" : ""}
            </p>
            <Button
              type="button"
              size="sm"
              className="rounded-xl h-9 px-4 text-sm font-medium"
              onClick={() => setDrawer({ type: "createProblem" })}
              data-ocid="author-create-problem-btn"
            >
              <Plus size={15} className="mr-1.5" />
              New Problem
            </Button>
          </div>

          {problemsLoading ? (
            <div className="space-y-3">
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-20 w-full rounded-xl" />
              ))}
            </div>
          ) : problems.length === 0 ? (
            <div
              className="flex flex-col items-center gap-3 py-14 text-center"
              data-ocid="author-problems-empty"
            >
              <div className="w-14 h-14 rounded-2xl bg-muted flex items-center justify-center">
                <Code2 size={24} className="text-muted-foreground" />
              </div>
              <p className="font-display font-semibold text-foreground">
                No problems yet
              </p>
              <p className="text-muted-foreground text-sm">
                Create coding challenges for students to solve.
              </p>
              <Button
                type="button"
                size="sm"
                className="rounded-xl mt-1"
                onClick={() => setDrawer({ type: "createProblem" })}
                data-ocid="author-problems-empty-cta"
              >
                <Plus size={14} className="mr-1.5" /> Create first problem
              </Button>
            </div>
          ) : (
            <div className="space-y-3">
              {problems.map((p) => (
                <ProblemRow
                  key={String(p.id)}
                  problem={p}
                  onEdit={() => setDrawer({ type: "editProblem", problem: p })}
                />
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>

      {/* Slide-over drawer */}
      {drawer.type !== "none" && (
        <div
          className="fixed inset-0 z-50 flex"
          data-ocid="author-drawer-overlay"
        >
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-foreground/20 backdrop-blur-sm animate-fade-in"
            role="button"
            tabIndex={0}
            aria-label="Close drawer"
            onClick={() => setDrawer({ type: "none" })}
            onKeyDown={(e) => e.key === "Escape" && setDrawer({ type: "none" })}
          />
          {/* Panel */}
          <div className="relative ml-auto w-full max-w-lg h-full bg-background border-l border-border shadow-elevated flex flex-col animate-slide-in-right overflow-hidden">
            {/* Panel header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-border bg-card shrink-0">
              <h2 className="font-display font-semibold text-foreground text-base">
                {drawer.type === "createBlog" && "New Article"}
                {drawer.type === "editBlog" && "Edit Article"}
                {drawer.type === "createProblem" && "New Problem"}
                {drawer.type === "editProblem" && "Edit Problem"}
              </h2>
              <button
                type="button"
                className="w-8 h-8 rounded-lg flex items-center justify-center text-muted-foreground hover:bg-muted hover:text-foreground transition-smooth"
                onClick={() => setDrawer({ type: "none" })}
                aria-label="Close"
                data-ocid="author-drawer-close"
              >
                <X size={16} />
              </button>
            </div>

            {/* Panel content */}
            <div className="flex-1 overflow-y-auto p-5">
              {(drawer.type === "createBlog" || drawer.type === "editBlog") && (
                <BlogForm
                  initialValues={
                    drawer.type === "editBlog"
                      ? {
                          title: drawer.blog.title,
                          content: "",
                          coverImageUrl: drawer.blog.coverImageUrl,
                          tags: drawer.blog.tags.join(", "),
                        }
                      : undefined
                  }
                  isEdit={drawer.type === "editBlog"}
                  blogId={
                    drawer.type === "editBlog" ? drawer.blog.id : undefined
                  }
                  isSaving={
                    createBlogMutation.isPending || updateBlogMutation.isPending
                  }
                  onSave={(data, publish) => {
                    if (drawer.type === "editBlog") {
                      updateBlogMutation.mutate({
                        id: drawer.blog.id,
                        title: data.title,
                        content: data.content,
                        coverImageUrl: data.coverImageUrl,
                        tags: data.tags
                          .split(",")
                          .map((t) => t.trim())
                          .filter(Boolean),
                      });
                      if (publish) {
                        toggleMutation.mutate({
                          id: drawer.blog.id,
                          publish: true,
                        });
                      }
                    } else {
                      createBlogMutation.mutate({
                        title: data.title,
                        content: data.content,
                        coverImageUrl: data.coverImageUrl,
                        tags: data.tags
                          .split(",")
                          .map((t) => t.trim())
                          .filter(Boolean),
                      });
                      if (publish) {
                        // After create, publish will be handled separately with update
                      }
                    }
                  }}
                  onCancel={() => setDrawer({ type: "none" })}
                />
              )}
              {(drawer.type === "createProblem" ||
                drawer.type === "editProblem") && (
                <ProblemForm
                  isSaving={createProblemMutation.isPending}
                  onSave={(data) => {
                    createProblemMutation.mutate(data);
                  }}
                  onCancel={() => setDrawer({ type: "none" })}
                />
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function AuthorPage() {
  return (
    <ProtectedRoute requireAuth>
      <AuthorContent />
    </ProtectedRoute>
  );
}
