import { useState, useEffect } from "react";
import { ArrowUpTrayIcon, XCircleIcon } from "@heroicons/react/24/outline";
import RichTextEditor from "@/components/RichTextEditor";
import EditModalShell, {
  fieldClass,
  fileClass,
  iconLabelClass,
  labelClass,
} from "./EditModalShell";
import {
  validateBlogForm,
  parseBackendErrors,
  scrollToFirstError,
  type ValidationErrors,
} from "@/lib/validation";

interface EditBlogModalProps {
  blog: any;
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: FormData) => Promise<void>;
  isSubmitting?: boolean;
}

export default function EditBlogModal({
  blog,
  isOpen,
  onClose,
  onSave,
  isSubmitting = false,
}: EditBlogModalProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [content, setContent] = useState("");
  const [coverImage, setCoverImage] = useState<File | null>(null);
  const [errors, setErrors] = useState<ValidationErrors>({});

  useEffect(() => {
    if (blog) {
      setTitle(blog.title || "");
      setDescription(blog.description || "");
      setContent(blog.content || "");
      setCoverImage(null);
      setErrors({}); // Clear errors when blog changes
    }
  }, [blog]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    // Client-side validation with isUpdate flag
    const validationErrors = validateBlogForm({
      title,
      description,
      content,
      coverImage,
      isUpdate: true, // This makes cover image optional
    });

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      scrollToFirstError();
      return;
    }

    try {
      const formData = new FormData();
      formData.append("title", title);
      formData.append("description", description);
      formData.append("content", content);
      if (coverImage) {
        formData.append("cover_image", coverImage);
      }
      await onSave(formData);
    } catch (error: any) {
      // Parse backend validation errors
      if (error?.response?.data) {
        const backendErrors = parseBackendErrors(error.response.data);
        setErrors(backendErrors);
        scrollToFirstError();
      }
    }
  };

  if (!isOpen) return null;

  return (
    <EditModalShell
      title="Edit Blog Post"
      onClose={onClose}
      onSubmit={handleSubmit}
      isSubmitting={isSubmitting}
      wide
    >
      {/* Title */}
      <div className="space-y-2">
        <label className={labelClass}>Blog Title</label>
        <input
          type="text"
          required
          className={fieldClass(errors.title)}
          placeholder="Enter blog title"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            if (errors.title) {
              const newErrors = { ...errors };
              delete newErrors.title;
              setErrors(newErrors);
            }
          }}
        />
        {errors.title && (
          <p className="error-message text-red-400 text-sm mt-1 flex items-center gap-1">
            <XCircleIcon className="w-4 h-4" />
            {errors.title}
          </p>
        )}
      </div>

      {/* Description */}
      <div className="space-y-2">
        <label className={labelClass}>Short Description</label>
        <input
          type="text"
          required
          className={fieldClass(errors.description)}
          placeholder="Brief description for the blog preview"
          value={description}
          onChange={(e) => {
            setDescription(e.target.value);
            if (errors.description) {
              const newErrors = { ...errors };
              delete newErrors.description;
              setErrors(newErrors);
            }
          }}
        />
        {errors.description && (
          <p className="error-message text-red-400 text-sm mt-1 flex items-center gap-1">
            <XCircleIcon className="w-4 h-4" />
            {errors.description}
          </p>
        )}
      </div>

      {/* Content */}
      <div className="space-y-2">
        <label className={labelClass}>Blog Content</label>
        <div
          className={`bg-slate-900 rounded-lg border overflow-hidden ${
            errors.content ? "border-red-500" : "border-slate-600"
          }`}
        >
          <RichTextEditor
            value={content}
            onChange={(newContent) => {
              setContent(newContent);
              if (errors.content) {
                const newErrors = { ...errors };
                delete newErrors.content;
                setErrors(newErrors);
              }
            }}
            className="min-h-[350px]"
          />
        </div>
        {errors.content && (
          <p className="error-message text-red-400 text-sm mt-1 flex items-center gap-1">
            <XCircleIcon className="w-4 h-4" />
            {errors.content}
          </p>
        )}
      </div>

      {/* Cover Image Upload */}
      <div className="space-y-2">
        <label className={iconLabelClass}>
          <ArrowUpTrayIcon className="w-4 h-4 text-blue-400" />
          Update Cover Image{" "}
          {coverImage && (
            <span className="text-green-400 normal-case">
              ({coverImage.name})
            </span>
          )}
          {blog?.cover_image && !coverImage && (
            <span className="text-slate-400 normal-case">
              (Current cover set)
            </span>
          )}
        </label>
        <input
          type="file"
          accept="image/*"
          className={fileClass(errors.cover_image)}
          onChange={(e) => {
            setCoverImage(e.target.files?.[0] || null);
            if (errors.cover_image) {
              const newErrors = { ...errors };
              delete newErrors.cover_image;
              setErrors(newErrors);
            }
          }}
        />
        {coverImage && coverImage.type?.startsWith("image/") && (
          <div className="mt-3">
            <img
              src={URL.createObjectURL(coverImage)}
              alt="New cover preview"
              className="max-h-48 w-full object-cover rounded-lg border border-slate-600"
            />
          </div>
        )}
        {!coverImage && blog?.cover_image && (
          <div className="mt-3">
            <img
              src={blog.cover_image}
              alt="Current cover preview"
              className="max-h-48 w-full object-cover rounded-lg border border-slate-600"
            />
          </div>
        )}
        {errors.cover_image && (
          <p className="error-message text-red-400 text-sm mt-1 flex items-center gap-1">
            <XCircleIcon className="w-4 h-4" />
            {errors.cover_image}
          </p>
        )}
      </div>
    </EditModalShell>
  );
}
