import { useState, useEffect } from "react";
import { useDashboardModalTheme } from "@/components/modals/DashboardModalTheme";
import {
  ModalFormSection,
  ModalFieldGrid,
  ModalCharacterCount,
} from "@/components/modals/ModalFormLayout";
import styles from "@/components/modals/DashboardModalTheme.module.css";
import {
  ArrowUpTrayIcon,
  MapPinIcon,
  CalendarIcon,
  ClockIcon,
  XCircleIcon,
} from "@heroicons/react/24/outline";
import EditModalShell, {
  fieldClass,
  fileClass,
  iconLabelClass,
  labelClass,
} from "./EditModalShell";
import {
  validateEventForm,
  parseBackendErrors,
  scrollToFirstError,
  type ValidationErrors,
} from "@/lib/validation";

interface EditEventModalProps {
  event: any;
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: FormData) => Promise<void>;
  isSubmitting?: boolean;
}

export default function EditEventModal({
  event,
  isOpen,
  onClose,
  onSave,
  isSubmitting = false,
}: EditEventModalProps) {
  const theme = useDashboardModalTheme();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [time, setTime] = useState("");
  const [location, setLocation] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [formLink, setFormLink] = useState("");
  const [image, setImage] = useState<File | null>(null);
  const [errors, setErrors] = useState<ValidationErrors>({});

  useEffect(() => {
    if (event) {
      setTitle(event.title || "");
      setDescription(event.description || "");
      setDate(event.date || "");
      setEndDate(event.end_date || "");
      setTime(event.time || "");
      setLocation(event.location || "");
      setContactEmail(event.contact_email || "");
      setFormLink(event.form_link || "");
      setImage(null);
      setErrors({});
    }
  }, [event]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Client-side validation with isUpdate flag
    const validationErrors = validateEventForm({
      title,
      description,
      date,
      end_date: endDate,
      time,
      location,
      contactEmail,
      formLink,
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
      formData.append("date", date);
      // Always send end_date and time (even if empty) to allow clearing them
      formData.append("end_date", endDate.trim());
      formData.append("time", time.trim());
      formData.append("location", location);
      formData.append("contact_email", contactEmail);
      if (formLink.trim()) formData.append("form_link", formLink.trim());
      // Don't send featured/coming_soon - let backend/admins control these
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

  const imageField = (
    <div className={`${styles.uploadCard} space-y-2`}>
      <label className={iconLabelClass}>
        <ArrowUpTrayIcon className="w-4 h-4 text-blue-400" />
        Update Event Image{" "}
        {image && (
          <span className="text-green-400 normal-case">({image.name})</span>
        )}
        {event?.image && !image && (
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
      {!image && event?.image && (
        <div className="mt-3">
          <img
            src={event.image}
            alt="Current image preview"
            className="max-h-48 w-full object-cover rounded-lg border border-slate-600"
          />
        </div>
      )}
    </div>
  );

  return (
    <EditModalShell
      title="Edit Event"
      description="Update the schedule and details of your community event."
      onClose={onClose}
      onSubmit={handleSubmit}
      isSubmitting={isSubmitting}
    >
      <ModalFormSection title="Event details">
        {theme.section && imageField}
        {/* Title */}
        <div className="space-y-2">
          <label className={`${labelClass} ${styles.countLabel}`}>
            Event Title
            <ModalCharacterCount value={title} max={200} />
          </label>
          <input
            type="text"
            required
            className={fieldClass(errors.title)}
            placeholder="Enter event title"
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
            placeholder="Describe your event"
            rows={theme.section ? 3 : 4}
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

      </ModalFormSection>
      <ModalFormSection title="Schedule" icon={<ClockIcon />} framed>
        <ModalFieldGrid>
          {/* Date, End Date and Time */}
          <div className={`${styles.fieldGrid} grid grid-cols-1 md:grid-cols-2 gap-4`}>
            <div className="space-y-2">
              <label className={iconLabelClass}>
                <CalendarIcon className="w-4 h-4 text-blue-400" />
                Start Date *
              </label>
              <input
                type="date"
                required
                className={fieldClass(errors.date)}
                value={date}
                onChange={(e) => {
                  setDate(e.target.value);
                  if (errors.date) {
                    const { date, ...rest } = errors;
                    setErrors(rest);
                  }
                }}
              />
              {errors.date && (
                <p className="error-message text-red-400 text-sm mt-1 flex items-center gap-1">
                  <XCircleIcon className="w-4 h-4" />
                  {errors.date}
                </p>
              )}
            </div>
            <div className="space-y-2">
              <label className={iconLabelClass}>
                <CalendarIcon className="w-4 h-4 text-blue-400" />
                End Date (Optional)
              </label>
              <input
                type="date"
                className={fieldClass(errors.end_date)}
                value={endDate}
                onChange={(e) => {
                  setEndDate(e.target.value);
                  if (errors.end_date) {
                    const { end_date, ...rest } = errors;
                    setErrors(rest);
                  }
                }}
              />
              {errors.end_date && (
                <p className="error-message text-red-400 text-sm mt-1 flex items-center gap-1">
                  <XCircleIcon className="w-4 h-4" />
                  {errors.end_date}
                </p>
              )}
            </div>
          </div>

          {/* Time */}
          <div className="space-y-2">
            <label className={iconLabelClass}>
              <ClockIcon className="w-4 h-4 text-blue-400" />
              Time (Optional)
            </label>
            <input
              type="time"
              className={fieldClass(errors.time)}
              value={time}
              onChange={(e) => {
                setTime(e.target.value);
                if (errors.time) {
                  const { time, ...rest } = errors;
                  setErrors(rest);
                }
              }}
            />
            {errors.time && (
              <p className="error-message text-red-400 text-sm mt-1 flex items-center gap-1">
                <XCircleIcon className="w-4 h-4" />
                {errors.time}
              </p>
            )}
          </div>

        </ModalFieldGrid>
      </ModalFormSection>
      <ModalFormSection title="Location" icon={<MapPinIcon />}>
        {/* Location */}
        <div className="space-y-2">
          <label className={iconLabelClass}>
            <MapPinIcon className="w-4 h-4 text-blue-400" />
            Location
          </label>
          <input
            type="text"
            required
            className={fieldClass(errors.location)}
            placeholder="Event location"
            value={location}
            onChange={(e) => {
              setLocation(e.target.value);
              if (errors.location) {
                const { location, ...rest } = errors;
                setErrors(rest);
              }
            }}
          />
          {errors.location && (
            <p className="error-message text-red-400 text-sm mt-1 flex items-center gap-1">
              <XCircleIcon className="w-4 h-4" />
              {errors.location}
            </p>
          )}
        </div>

      </ModalFormSection>
      <ModalFormSection title="Contact & registration">
        <ModalFieldGrid>
          {/* Contact Email */}
          <div className="space-y-2">
            <label className={iconLabelClass}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="w-4 h-4 text-blue-400"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75"
                />
              </svg>
              Contact Email
            </label>
            <input
              type="email"
              required
              className={fieldClass(errors.contactEmail)}
              placeholder="Contact email for inquiries"
              value={contactEmail}
              onChange={(e) => {
                setContactEmail(e.target.value);
                if (errors.contactEmail) {
                  const { contactEmail, ...rest } = errors;
                  setErrors(rest);
                }
              }}
            />
            {errors.contactEmail && (
              <p className="error-message text-red-400 text-sm mt-1 flex items-center gap-1">
                <XCircleIcon className="w-4 h-4" />
                {errors.contactEmail}
              </p>
            )}
          </div>

          {/* Form Link */}
          <div className="space-y-2">
            <label className={iconLabelClass}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="w-4 h-4 text-blue-400"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M13.19 8.688a4.5 4.5 0 0 1 1.242 7.244l-4.5 4.5a4.5 4.5 0 0 1-6.364-6.364l1.757-1.757m13.35-.622 1.757-1.757a4.5 4.5 0 0 0-6.364-6.364l-4.5 4.5a4.5 4.5 0 0 0 1.242 7.244"
                />
              </svg>
              Registration/Form Link
              <span className="text-slate-400 font-normal normal-case">
                (Optional)
              </span>
            </label>
            <input
              type="url"
              className={fieldClass(errors.formLink)}
              placeholder="Google Forms, registration link, etc."
              value={formLink}
              onChange={(e) => {
                setFormLink(e.target.value);
                if (errors.formLink) {
                  const { formLink, ...rest } = errors;
                  setErrors(rest);
                }
              }}
            />
            {errors.formLink && (
              <p className="error-message text-red-400 text-sm mt-1 flex items-center gap-1">
                <XCircleIcon className="w-4 h-4" />
                {errors.formLink}
              </p>
            )}
          </div>

        </ModalFieldGrid>
      </ModalFormSection>
      {!theme.section && imageField}
    </EditModalShell>
  );
}
