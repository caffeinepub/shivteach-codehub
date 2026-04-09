import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, Minus, Plus, Save } from "lucide-react";
import { Controller, useFieldArray, useForm } from "react-hook-form";
import type { CreateProblemRequest } from "../types";
import { Difficulty } from "../types";

interface ProblemFormValues {
  title: string;
  description: string;
  difficulty: Difficulty;
  tags: string;
  testCases: Array<{ input: string; expectedOutput: string }>;
}

interface ProblemFormProps {
  isSaving: boolean;
  onSave: (data: CreateProblemRequest) => void;
  onCancel: () => void;
}

export function ProblemForm({ isSaving, onSave, onCancel }: ProblemFormProps) {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<ProblemFormValues>({
    defaultValues: {
      title: "",
      description: "",
      difficulty: Difficulty.easy,
      tags: "",
      testCases: [{ input: "", expectedOutput: "" }],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "testCases",
  });

  function onSubmit(data: ProblemFormValues) {
    onSave({
      title: data.title,
      description: data.description,
      difficulty: data.difficulty,
      tags: data.tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      testCases: data.testCases,
    });
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      {/* Title */}
      <div className="space-y-1.5">
        <Label
          htmlFor="prob-title"
          className="text-sm font-medium text-foreground"
        >
          Problem Title <span className="text-destructive">*</span>
        </Label>
        <Input
          id="prob-title"
          placeholder="e.g. Two Sum"
          className="rounded-xl h-10 border-input bg-card text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-primary/30 transition-smooth"
          data-ocid="problem-form-title"
          {...register("title", {
            required: "Title is required",
            minLength: { value: 3, message: "At least 3 characters" },
          })}
        />
        {errors.title && (
          <p className="text-xs text-destructive">{errors.title.message}</p>
        )}
      </div>

      {/* Difficulty */}
      <div className="space-y-1.5">
        <Label className="text-sm font-medium text-foreground">
          Difficulty <span className="text-destructive">*</span>
        </Label>
        <Controller
          name="difficulty"
          control={control}
          render={({ field }) => (
            <Select value={field.value} onValueChange={field.onChange}>
              <SelectTrigger
                className="rounded-xl h-10 border-input bg-card text-foreground focus:ring-2 focus:ring-primary/30 transition-smooth"
                data-ocid="problem-form-difficulty"
              >
                <SelectValue placeholder="Select difficulty" />
              </SelectTrigger>
              <SelectContent className="rounded-xl">
                <SelectItem value={Difficulty.easy}>Easy</SelectItem>
                <SelectItem value={Difficulty.medium}>Medium</SelectItem>
                <SelectItem value={Difficulty.hard}>Hard</SelectItem>
              </SelectContent>
            </Select>
          )}
        />
      </div>

      {/* Description */}
      <div className="space-y-1.5">
        <Label
          htmlFor="prob-desc"
          className="text-sm font-medium text-foreground"
        >
          Description (Markdown) <span className="text-destructive">*</span>
        </Label>
        <Textarea
          id="prob-desc"
          placeholder="## Problem Statement&#10;&#10;Given an array of integers `nums` and an integer `target`...&#10;&#10;**Constraints:**&#10;- 2 <= nums.length <= 10^4"
          rows={8}
          className="rounded-xl border-input bg-card text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-primary/30 transition-smooth font-mono text-sm leading-relaxed resize-none"
          data-ocid="problem-form-description"
          {...register("description", {
            required: "Description is required",
            minLength: { value: 20, message: "At least 20 characters" },
          })}
        />
        {errors.description && (
          <p className="text-xs text-destructive">
            {errors.description.message}
          </p>
        )}
      </div>

      {/* Tags */}
      <div className="space-y-1.5">
        <Label
          htmlFor="prob-tags"
          className="text-sm font-medium text-foreground"
        >
          Tags
        </Label>
        <Input
          id="prob-tags"
          placeholder="array, hash-map, two-pointers"
          className="rounded-xl h-10 border-input bg-card text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-primary/30 transition-smooth"
          data-ocid="problem-form-tags"
          {...register("tags")}
        />
        <p className="text-xs text-muted-foreground">Comma-separated tags</p>
      </div>

      {/* Test Cases */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <Label className="text-sm font-medium text-foreground">
            Test Cases <span className="text-destructive">*</span>
          </Label>
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="h-7 px-2.5 text-xs rounded-lg border-primary/30 text-primary hover:bg-primary/10 transition-smooth"
            onClick={() => append({ input: "", expectedOutput: "" })}
            data-ocid="problem-form-add-testcase"
          >
            <Plus size={12} className="mr-1" />
            Add Case
          </Button>
        </div>

        <div className="space-y-3">
          {fields.map((field, idx) => (
            <div
              key={field.id}
              className="p-4 rounded-xl border border-border bg-muted/30 space-y-3 animate-slide-up"
              data-ocid={`problem-form-testcase-${idx}`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                  Test Case {idx + 1}
                </span>
                {fields.length > 1 && (
                  <button
                    type="button"
                    className="w-6 h-6 rounded-md flex items-center justify-center text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-smooth"
                    onClick={() => remove(idx)}
                    aria-label="Remove test case"
                    data-ocid={`problem-form-remove-testcase-${idx}`}
                  >
                    <Minus size={12} />
                  </button>
                )}
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <Label className="text-xs text-muted-foreground">Input</Label>
                  <Textarea
                    placeholder="[2,7,11,15]\n9"
                    rows={3}
                    className="rounded-lg border-input bg-card text-foreground text-xs font-mono placeholder:text-muted-foreground focus:ring-2 focus:ring-primary/30 transition-smooth resize-none"
                    data-ocid={`problem-form-input-${idx}`}
                    {...register(`testCases.${idx}.input` as const, {
                      required: "Input required",
                    })}
                  />
                </div>
                <div className="space-y-1">
                  <Label className="text-xs text-muted-foreground">
                    Expected Output
                  </Label>
                  <Textarea
                    placeholder="[0,1]"
                    rows={3}
                    className="rounded-lg border-input bg-card text-foreground text-xs font-mono placeholder:text-muted-foreground focus:ring-2 focus:ring-primary/30 transition-smooth resize-none"
                    data-ocid={`problem-form-output-${idx}`}
                    {...register(`testCases.${idx}.expectedOutput` as const, {
                      required: "Output required",
                    })}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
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
          data-ocid="problem-form-cancel"
        >
          Cancel
        </Button>
        <Button
          type="submit"
          size="sm"
          className="flex-1 rounded-xl h-10 font-medium transition-smooth"
          disabled={isSaving}
          data-ocid="problem-form-save"
        >
          {isSaving ? (
            <Loader2 size={14} className="mr-1.5 animate-spin" />
          ) : (
            <Save size={14} className="mr-1.5" />
          )}
          Save Problem
        </Button>
      </div>
    </form>
  );
}
