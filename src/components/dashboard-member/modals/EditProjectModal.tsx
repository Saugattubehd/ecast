import { useState, useEffect } from "react";
import {
  ArrowUpTrayIcon,
  LinkIcon,
  GlobeAltIcon,
  XCircleIcon,
} from "@heroicons/react/24/outline";
import EditModalShell, {
  fieldClass,
  fileClass,
  iconLabelClass,
  labelClass,
} from "./EditModalShell";
import {
  validateProjectForm,
  parseBackendErrors,
  scrollToFirstError,
  type ValidationErrors,
} from "@/lib/validation";

interface EditProjectModalProps {
  project: any;
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: FormData) => Promise<void>;
  isSubmitting?: boolean;
}

export default function EditProjectModal({
  project,
  isOpen,
  onClose,
  onSave,
  isSubmitting = false,
}: EditProjectModalProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [repoLink, setRepoLink] = useState("");
  const [liveLink, setLiveLink] = useState("");
  const [image, setImage] = useState<File | null>(null);
  const [errors, setErrors] = useState<ValidationErrors>({});

  useEffect(() => {
    if (project) {
      setTitle(project.title || "");
      setDescription(project.description || "");
      setRepoLink(project.repo_link || "");
      setLiveLink(project.live_link || "");
      setImage(null);
      setErrors({});
    }
  }, [project]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Client-side validation with isUpdate flag
    const validationErrors = validateProjectForm({
      title,
      description,
      repoLink,
      liveLink,
      image,
      isUpdate: true, // This makes image optional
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
      if (repoLink) formData.append("repo_link", repoLink);
      if (liveLink) formData.append("live_link", liveLink);
      if (image) {
        formData.append("image", image);
      }
      await onSave(formData);
    } catch (error: any) {
      if (error.response?.data) {
        const backendErrors = parseBackendErrors(error.response.data);
        setErrors(backendErrors);
        scrollToFirstError();
      }
    }
  };

  if (!isOpen) return null;

  return (
    <EditModalShell
      title="Edit Project"
      onClose={onClose}
      onSubmit={handleSubmit}
      isSubmitting={isSubmitting}
    >
      {/* Title */}
      <div className="space-y-2">
        <label className={labelClass}>Project Title</label>
        <input
          type="text"
          required
          className={fieldClass(errors.title)}
          placeholder="Enter project title"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            if (errors.title) {
              const { title, ...rest } = errors;
              setErrors(rest);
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
        <label className={labelClass}>Description</label>
        <textarea
          required
          className={`${fieldClass(errors.description)} resize-none`}
          placeholder="Describe your project"
          rows={4}
          value={description}
          onChange={(e) => {
            setDescription(e.target.value);
            if (errors.description) {
              const { description, ...rest } = errors;
              setErrors(rest);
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

      {/* Repository Link */}
      <div className="space-y-2">
        <label className={iconLabelClass}>
          <LinkIcon className="w-4 h-4 text-blue-400" />
          Repository Link
        </label>
        <input
          type="url"
          required
          className={fieldClass(errors.repoLink)}
          placeholder="https://github.com/username/repo"
          value={repoLink}
          onChange={(e) => {
            setRepoLink(e.target.value);
            if (errors.repoLink) {
              const { repoLink, ...rest } = errors;
              setErrors(rest);
            }
          }}
        />
        {errors.repoLink && (
          <p className="error-message text-red-400 text-sm mt-1 flex items-center gap-1">
            <XCircleIcon className="w-4 h-4" />
            {errors.repoLink}
          </p>
        )}
      </div>

      {/* Live Link */}
      <div className="space-y-2">
        <label className={iconLabelClass}>
          <GlobeAltIcon className="w-4 h-4 text-blue-400" />
          Live Demo Link (Optional)
        </label>
        <input
          type="url"
          className={fieldClass(errors.liveLink)}
          placeholder="https://your-project.com"
          value={liveLink}
          onChange={(e) => {
            setLiveLink(e.target.value);
            if (errors.liveLink) {
              const { liveLink, ...rest } = errors;
              setErrors(rest);
            }
          }}
        />
        {errors.liveLink && (
          <p className="error-message text-red-400 text-sm mt-1 flex items-center gap-1">
            <XCircleIcon className="w-4 h-4" />
            {errors.liveLink}
          </p>
        )}
      </div>

      {/* Image Upload */}
      <div className="space-y-2">
        <label className={iconLabelClass}>
          <ArrowUpTrayIcon className="w-4 h-4 text-blue-400" />
          Update Project Image{" "}
          {image && (
            <span className="text-green-400 normal-case">({image.name})</span>
          )}
          {project?.image && !image && (
            <span className="text-slate-400 normal-case">
              (Current image set)
            </span>
          )}
        </label>
        <input
          type="file"
          accept="image/*"
          className={fileClass(errors.image)}
          onChange={(e) => {
            setImage(e.target.files?.[0] || null);
            if (errors.image) {
              const { image, ...rest } = errors;
              setErrors(rest);
            }
          }}
        />
        {errors.image && (
          <p className="error-message text-red-400 text-sm mt-1 flex items-center gap-1">
            <XCircleIcon className="w-4 h-4" />
            {errors.image}
          </p>
        )}
        {image && image.type?.startsWith("image/") && (
          <div className="mt-3">
            <img
              src={URL.createObjectURL(image)}
              alt="New image preview"
              className="max-h-48 w-full object-cover rounded-lg border border-slate-600"
            />
          </div>
        )}
        {!image && project?.image && (
          <div className="mt-3">
            <img
              src={project.image}
              alt="Current image preview"
              className="max-h-48 w-full object-cover rounded-lg border border-slate-600"
            />
          </div>
        )}
      </div>
    </EditModalShell>
  );
}
