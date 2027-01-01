import { useEffect, useId, useMemo, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import {
  CheckIcon,
  ChevronUpDownIcon,
  MagnifyingGlassIcon,
} from "@heroicons/react/24/outline";
import styles from "./DashboardSelect.module.css";

export type DashboardSelectOption = {
  value: string;
  label: string;
  description?: string;
  badge?: string;
  urgent?: boolean;
};

type Props = {
  value: string | number;
  onChange: (value: string) => void;
  options: DashboardSelectOption[];
  placeholder: string;
  labelId: string;
  required?: boolean;
  emptyText?: string;
  searchPlaceholder?: string;
};

const SEARCH_THRESHOLD = 6;
const FINISHED_STATUSES = ["SUBMITTED", "COMPLETED", "CLOSED"];

function parseDueDate(value: unknown): Date | null {
  if (typeof value !== "string" || !value) return null;
  // Date-only values are due at the end of that local day, not UTC midnight.
  const dateOnly = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  const date = dateOnly
    ? new Date(
        Number(dateOnly[1]),
        Number(dateOnly[2]) - 1,
        Number(dateOnly[3]),
        23,
        59,
        59,
      )
    : new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

export function toTaskOptions(tasks: any[]): DashboardSelectOption[] {
  return tasks.map((task) => {
    const due = parseDueDate(task.due_date);
    const status = task.status || "OPEN";
    const overdue =
      !!due && due < new Date() && !FINISHED_STATUSES.includes(status);
    const dueText = due
      ? `Due ${due.toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        })}`
      : "No deadline";
    return {
      value: String(task.id),
      label: task.title,
      description: overdue ? `${dueText} · Overdue` : dueText,
      badge: status,
      urgent: overdue,
    };
  });
}

export default function DashboardSelect({
  value,
  onChange,
  options,
  placeholder,
  labelId,
  required = false,
  emptyText = "No options available",
  searchPlaceholder = "Search...",
}: Props) {
  const id = useId();
  const listId = `${id}-list`;
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [invalid, setInvalid] = useState(false);

  const current = String(value ?? "");
  const selected = options.find((option) => option.value === current);
  const searchable = options.length > SEARCH_THRESHOLD;

  const rows = useMemo(() => {
    const term = query.trim().toLowerCase();
    const matches = term
      ? options.filter((option) =>
          [option.label, option.description, option.badge].some((text) =>
            text?.toLowerCase().includes(term),
          ),
        )
      : options;
    return selected && !term
      ? [{ value: "", label: "Clear selection" }, ...matches]
      : matches;
  }, [options, query, selected]);

  useEffect(() => {
    if (!open) return;
    (searchable ? searchRef.current : listRef.current)?.focus();
    const closeOnOutsidePress = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", closeOnOutsidePress);
    return () => document.removeEventListener("mousedown", closeOnOutsidePress);
  }, [open, searchable]);

  useEffect(() => {
    if (!open) return;
    const active = document.getElementById(`${id}-option-${activeIndex}`);
    (active ?? listRef.current)?.scrollIntoView({ block: "nearest" });
  }, [open, activeIndex, id]);

  const openList = () => {
    setQuery("");
    setActiveIndex(selected ? options.indexOf(selected) + 1 : 0);
    setOpen(true);
  };

  const close = () => {
    setOpen(false);
    triggerRef.current?.focus();
  };

  const choose = (option: DashboardSelectOption) => {
    setInvalid(false);
    onChange(option.value);
    close();
  };

  const onTriggerKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (!open && (event.key === "ArrowDown" || event.key === "ArrowUp")) {
      event.preventDefault();
      openList();
    }
  };

  const onPopupKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const last = rows.length - 1;
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((index) => Math.min(index + 1, last));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((index) => Math.max(index - 1, 0));
    } else if (event.key === "Home" && !searchable) {
      event.preventDefault();
      setActiveIndex(0);
    } else if (event.key === "End" && !searchable) {
      event.preventDefault();
      setActiveIndex(last);
    } else if (event.key === "Enter" || (event.key === " " && !searchable)) {
      // Always swallow Enter so it never submits the surrounding form.
      event.preventDefault();
      if (rows[activeIndex]) choose(rows[activeIndex]);
    } else if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      close();
    }
  };

  const activeId =
    open && rows[activeIndex] ? `${id}-option-${activeIndex}` : undefined;
  const showError = invalid && !selected;

  return (
    <div
      ref={rootRef}
      className={styles.root}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setOpen(false);
        }
      }}
    >
      {required && (
        // Keeps the browser's required-field check; the message is shown inline.
        <select
          tabIndex={-1}
          aria-hidden="true"
          required
          value={selected ? current : ""}
          onChange={(event) => onChange(event.target.value)}
          onInvalid={(event) => {
            event.preventDefault();
            setInvalid(true);
            const form = event.currentTarget.form;
            if (form?.querySelector(":invalid") === event.currentTarget) {
              triggerRef.current?.focus();
            }
          }}
          style={{ display: "none" }}
        >
          <option value="" />
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      )}
      <button
        ref={triggerRef}
        type="button"
        id={`${id}-trigger`}
        className={styles.trigger}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        aria-labelledby={`${labelId} ${id}-trigger`}
        aria-describedby={showError ? `${id}-error` : undefined}
        data-invalid={showError}
        onClick={() => (open ? setOpen(false) : openList())}
        onKeyDown={onTriggerKeyDown}
      >
        <span className={selected ? styles.value : styles.placeholder}>
          {selected ? selected.label : placeholder}
        </span>
        {selected?.badge && (
          <span className={styles.badge}>{selected.badge}</span>
        )}
        <ChevronUpDownIcon className={styles.chevron} aria-hidden="true" />
      </button>
      {showError && (
        <p id={`${id}-error`} role="alert" className={styles.error}>
          Please select an item in the list.
        </p>
      )}
      {open && (
        <div className={styles.popup} onKeyDown={onPopupKeyDown}>
          {searchable && (
            <div className={styles.searchRow}>
              <MagnifyingGlassIcon className={styles.chevron} aria-hidden="true" />
              <input
                ref={searchRef}
                type="text"
                role="combobox"
                className={styles.search}
                aria-label={searchPlaceholder}
                aria-expanded="true"
                aria-controls={listId}
                aria-autocomplete="list"
                aria-activedescendant={activeId}
                autoComplete="off"
                placeholder={searchPlaceholder}
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setActiveIndex(0);
                }}
              />
            </div>
          )}
          <div
            ref={listRef}
            id={listId}
            role="listbox"
            tabIndex={-1}
            className={`${styles.list} custom-scrollbar`}
            aria-labelledby={labelId}
            aria-activedescendant={searchable ? undefined : activeId}
          >
            {rows.length === 0 && (
              <p className={styles.empty}>
                {options.length === 0 ? emptyText : "No matches found"}
              </p>
            )}
            {rows.map((option, index) => (
              <div
                key={option.value}
                id={`${id}-option-${index}`}
                role="option"
                aria-selected={option.value === current}
                data-active={index === activeIndex}
                className={`${styles.option} ${option.value === "" ? styles.clear : ""}`}
                // Keep focus in the list so the press is not treated as a blur.
                onMouseDown={(event) => event.preventDefault()}
                onMouseMove={() => setActiveIndex(index)}
                onClick={() => choose(option)}
              >
                <span className={styles.optionText}>
                  <span className={styles.optionLabel}>{option.label}</span>
                  {option.description && (
                    <span
                      className={styles.optionDescription}
                      data-urgent={option.urgent}
                    >
                      {option.description}
                    </span>
                  )}
                </span>
                {option.badge && (
                  <span className={styles.badge}>{option.badge}</span>
                )}
                {option.value === current && (
                  <CheckIcon className={styles.check} aria-hidden="true" />
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
