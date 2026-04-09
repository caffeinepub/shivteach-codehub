import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Image, Loader2, Save, Send } from "lucide-react";
import { useForm } from "react-hook-form";

export interface BlogFormValues {
  title: string;
  content: string;
  coverImageUrl: string;
  tags: string;
}

interface BlogFormProps {
  initialValues?: BlogFormValues;
  isEdit?: boolean;
  blogId?: bigint;
  isSaving: boolean;
  onSave: (data: BlogFormValues, publish: boolean) => void;
  onCancel: () => void;
}

export function BlogForm({
  initialValues,
  isEdit = false,
  isSaving,
  onSave,
  onCancel,
}: BlogFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
    getValues,
  } = useForm<BlogFormValues>({
    defaultValues: initialValues ?? {
      title: "",
      content: "",
      coverImageUrl: "",
      tags: "",
    },
  });

  return (
    <form className="space-y-5">
      {/* Title */}
      <div className="space-y-1.5">
        <Label
          htmlFor="blog-title"
          className="text-sm font-medium text-foreground"
        >
          Title <span className="text-destructive">*</span>
        </Label>
        <Input
          id="blog-title"
          placeholder="e.g. Mastering Async/Await in Python"
          className="rounded-xl h-10 border-input bg-card text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-primary/30 transition-smooth"
          data-ocid="blog-form-title"
          {...register("title", {
            required: "Title is required",
            minLength: {
              value: 5,
              message: "Title must be at least 5 characters",
            },
          })}
        />
        {errors.title && (
          <p className="text-xs text-destructive mt-1">
            {errors.title.message}
          </p>
        )}
      </div>

      {/* Cover Image URL */}
      <div className="space-y-1.5">
        <Label
          htmlFor="blog-cover"
          className="text-sm font-medium text-foreground"
        >
          Cover Image URL
        </Label>
        <div className="relative">
          <Image
            size={15}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"
          />
          <Input
            id="blog-cover"
            placeholder="https://example.com/image.jpg"
            className="rounded-xl h-10 pl-9 border-input bg-card text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-primary/30 transition-smooth"
            data-ocid="blog-form-cover"
            {...register("coverImageUrl")}
          />
        </div>
        <p className="text-xs text-muted-foreground">
          Paste a public image URL or upload via object storage
        </p>
      </div>

      {/* Content */}
      <div className="space-y-1.5">
        <Label
          htmlFor="blog-content"
          className="text-sm font-medium text-foreground"
        >
          Content (Markdown) <span className="text-destructive">*</span>
        </Label>
        <Textarea
          id="blog-content"
          placeholder={`## Introduction\n\nWrite your article content here in **Markdown**...\n\n\`\`\`python\nprint("Hello, World!")\n\`\`\``}
          rows={12}
          className="rounded-xl border-input bg-card text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-primary/30 transition-smooth font-mono text-sm leading-relaxed resize-none"
          data-ocid="blog-form-content"
          {...register("content", {
            required: "Content is required",
            minLength: {
              value: 20,
              message: "Content must be at least 20 characters",
            },
          })}
        />
        {errors.content && (
          <p className="text-xs text-destructive mt-1">
            {errors.content.message}
          </p>
        )}
      </div>

      {/* Tags */}
      <div className="space-y-1.5">
        <Label
          htmlFor="blog-tags"
          className="text-sm font-medium text-foreground"
        >
          Tags
        </Label>
        <Input
          id="blog-tags"
          placeholder="python, async, tutorial"
          className="rounded-xl h-10 border-input bg-card text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-primary/30 transition-smooth"
          data-ocid="blog-form-tags"
          {...register("tags")}
        />
        <p className="text-xs text-muted-foreground">
          Comma-separated (e.g. python, async, tutorial)
        </p>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-3 pt-2">
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="flex-1 rounded-xl h-10 font-medium transition-smooth"
          onClick={onCancel}
          disabled={isSaving}
          data-ocid="blog-form-cancel"
        >
          Cancel
        </Button>
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="flex-1 rounded-xl h-10 font-medium border-primary/40 text-primary hover:bg-primary/10 transition-smooth"
          onClick={handleSubmit((data) => onSave(data, false))}
          disabled={isSaving}
          data-ocid="blog-form-save-draft"
        >
          {isSaving ? (
            <Loader2 size={14} className="mr-1.5 animate-spin" />
          ) : (
            <Save size={14} className="mr-1.5" />
          )}
          {isEdit ? "Save Changes" : "Save Draft"}
        </Button>
        <Button
          type="button"
          size="sm"
          className="flex-1 rounded-xl h-10 font-medium transition-smooth"
          onClick={handleSubmit(() => onSave(getValues(), true))}
          disabled={isSaving}
          data-ocid="blog-form-publish"
        >
          {isSaving ? (
            <Loader2 size={14} className="mr-1.5 animate-spin" />
          ) : (
            <Send size={14} className="mr-1.5" />
          )}
          Publish
        </Button>
      </div>
    </form>
  );
}
