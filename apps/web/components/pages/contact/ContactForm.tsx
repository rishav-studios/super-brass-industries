"use client";

import {
    ContactFormData,
    contactFormSchema,
    POPULAR_SUBJECTS,
} from "@/lib/schemas/contact.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { createBrowserSupabaseClient } from "@super/supabase/client";
import { Button } from "@super/ui/components/shadcn/button";
import {
    Field,
    FieldError,
    FieldGroup,
    FieldLabel,
} from "@super/ui/components/shadcn/field";
import { Input } from "@super/ui/components/shadcn/input";
import { toast } from "@super/ui/components/shadcn/sonner";
import { Textarea } from "@super/ui/components/shadcn/textarea";
import {
    AlertCircle,
    ArrowRight,
    Building2,
    Check,
    CheckCircle2,
    Copy,
    FileText,
    Loader2,
    Mail,
    Paperclip,
    Phone,
    UploadCloud,
    User,
    X,
} from "lucide-react";
import { motion } from "motion/react";
import { useLocale, useTranslations } from "next-intl";
import { DragEvent, useEffect, useRef, useState } from "react";
import { Controller, useForm } from "react-hook-form";

export default function ContactForm() {
    const t = useTranslations("Contact");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [submittedRef, setSubmittedRef] = useState<string | null>(null);
    const [isDragging, setIsDragging] = useState(false);
    const [copied, setCopied] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const locale = useLocale();
    // Spam traps: a hidden honeypot input and the time the form was shown.
    const honeypotRef = useRef<HTMLInputElement>(null);
    const startedAtRef = useRef<number | null>(null);
    useEffect(() => {
        startedAtRef.current = Date.now();
    }, []);

    const {
        control,
        handleSubmit,
        reset,
    } = useForm<ContactFormData>({
        resolver: zodResolver(contactFormSchema),
        defaultValues: {
            name: "",
            email: "",
            contact: "",
            company_name: "",
            subject: "",
            message: "",
            attachment: null,
        },
        mode: "onTouched",
    });

    const formatFileSize = (bytes: number): string => {
        if (bytes < 1024) return `${bytes} B`;
        if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
        return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
    };

    const onSubmit = async (data: ContactFormData) => {
        setIsSubmitting(true);
        try {
            const spamTraps = {
                website: honeypotRef.current?.value ?? "",
                started_at: startedAtRef.current ?? undefined,
            };

            // 1. Upload the drawing straight to storage with a one-time signed URL.
            let attachment = null;
            if (data.attachment && data.attachment instanceof File) {
                const file = data.attachment;
                const meta = { name: file.name, size: file.size, type: file.type };
                const urlRes = await fetch("/api/contact/attachment", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ ...meta, ...spamTraps }),
                });
                const urlData = await urlRes.json();
                if (!urlRes.ok || !urlData.success) {
                    throw new Error(urlData.message || "Could not upload the attached file.");
                }

                const { error: uploadError } = await createBrowserSupabaseClient()
                    .storage.from("contact-attachments")
                    .uploadToSignedUrl(urlData.path, urlData.token, file, {
                        contentType: file.type || "application/octet-stream",
                    });
                if (uploadError) throw new Error("Could not upload the attached file. Please try again.");

                attachment = { ...meta, path: urlData.path };
            }

            // 2. Submit the enquiry.
            const response = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    name: data.name,
                    email: data.email,
                    contact: data.contact,
                    company_name: data.company_name || undefined,
                    subject: data.subject,
                    message: data.message,
                    attachment,
                    locale,
                    source_page: window.location.pathname,
                    ...spamTraps,
                }),
            });

            const resData = await response.json();

            if (!response.ok || !resData.success) {
                throw new Error(resData.message || "Failed to submit inquiry.");
            }

            setSubmittedRef(resData.referenceId || "SBI-RFQ-CONFIRMED");
            setIsSubmitted(true);
            toast.success("Inquiry sent successfully! Our engineering team will review it within 24 hours.");
        } catch (error) {
            console.error("Submission error:", error);
            toast.error(error instanceof Error && error.message ? error.message : "Something went wrong. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleReset = () => {
        reset();
        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
        setIsSubmitted(false);
        setSubmittedRef(null);
        startedAtRef.current = Date.now();
    };

    const copyReferenceId = () => {
        if (submittedRef) {
            navigator.clipboard.writeText(submittedRef);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
            toast.info("Reference ID copied to clipboard!");
        }
    };

    if (isSubmitted) {
        return (
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white rounded-2xl border border-slate-200/80 p-8 sm:p-12 shadow-xl shadow-slate-100/60 relative overflow-hidden"
            >
                <div className="absolute top-0 right-0 w-64 h-64 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />
                <div className="text-center max-w-lg mx-auto">
                    <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner">
                        <CheckCircle2 className="w-9 h-9" />
                    </div>

                    <h3 className="font-heading font-bold text-2xl sm:text-3xl text-primary mb-3">
                        {t("form.successTitle")}
                    </h3>

                    <p className="text-slate-600 text-sm sm:text-base mb-6 leading-relaxed">
                        {t("form.successDesc")}{" "}
                        <span className="font-semibold text-primary">{submittedRef}</span>
                    </p>

                    {/* Reference ID card */}
                    {submittedRef && (
                        <div className="flex items-center justify-between gap-3 bg-slate-50 border border-slate-200 px-4 py-3 mb-6">
                            <div className="text-left">
                                <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">
                                    RFQ Reference ID
                                </span>
                                <span className="font-mono text-sm sm:text-base font-bold text-primary">
                                    {submittedRef}
                                </span>
                            </div>
                            <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                onClick={copyReferenceId}
                                className="text-xs font-medium text-slate-700 bg-white hover:bg-slate-100 border-slate-200 cursor-pointer"
                            >
                                {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                                {copied ? "Copied" : "Copy"}
                            </Button>
                        </div>
                    )}

                    <div className="bg-amber-500/10 border border-amber-500/20 p-4 mb-8 text-left">
                        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                            <strong className="text-amber-900 block mb-1">What happens next?</strong>
                            {t("form.successFollowup")}
                        </p>
                    </div>

                    <Button
                        type="button"
                        onClick={handleReset}
                        className="h-auto px-6 py-3 text-sm font-semibold text-white bg-primary hover:bg-primary/90 rounded-md shadow-md cursor-pointer"
                    >
                        {t("form.sendAnother")}
                    </Button>
                </div>
            </motion.div>
        );
    }

    return (
        <div className="bg-white rounded-xl border border-slate-200/80 p-6 sm:p-10 shadow-xl shadow-slate-100/60 relative">
            {/* Header */}
            <div className="mb-8 border-b border-slate-100 pb-6">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-semibold bg-amber-500/10 text-amber-700 border border-amber-500/20 mb-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                    RFQ &amp; Engineering Desk
                </span>
                <h2 className="font-heading text-2xl sm:text-3xl font-bold text-primary tracking-tight">
                    {t("form.title")}
                </h2>
                <p className="text-slate-500 text-sm sm:text-base mt-2 leading-relaxed">
                    {t("form.subtitle")}
                </p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)}>
                {/* Honeypot: invisible to people, filled in by bots. */}
                <div aria-hidden="true" className="absolute -left-2499.75 top-auto w-px h-px overflow-hidden">
                    <label htmlFor="contact-website">Website</label>
                    <input ref={honeypotRef} id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
                </div>
                <FieldGroup className="gap-6">
                    {/* Row 1: Name & Business Email */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        {/* Name Field */}
                        <Controller
                            name="name"
                            control={control}
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid} className="gap-1.5">
                                    <FieldLabel
                                        htmlFor="name"
                                        className="text-xs sm:text-sm font-semibold text-slate-700"
                                    >
                                        {t("form.nameLabel")} <span className="text-rose-500">*</span>
                                    </FieldLabel>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                                            <User className="w-4 h-4" />
                                        </div>
                                        <Input
                                            {...field}
                                            id="name"
                                            type="text"
                                            aria-invalid={fieldState.invalid}
                                            placeholder={t("form.namePlaceholder")}
                                            className="h-11 pl-10 pr-3.5 py-2.5 text-sm sm:text-base"
                                        />
                                    </div>
                                    {fieldState.invalid && fieldState.error?.message && (
                                        <FieldError className="text-xs text-rose-500 flex items-center gap-1">
                                            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                                            <span>{fieldState.error.message}</span>
                                        </FieldError>
                                    )}
                                </Field>
                            )}
                        />

                        {/* Email Field */}
                        <Controller
                            name="email"
                            control={control}
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid} className="gap-1.5">
                                    <FieldLabel
                                        htmlFor="email"
                                        className="text-xs sm:text-sm font-semibold text-slate-700"
                                    >
                                        {t("form.emailLabel")} <span className="text-rose-500">*</span>
                                    </FieldLabel>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                                            <Mail className="w-4 h-4" />
                                        </div>
                                        <Input
                                            {...field}
                                            id="email"
                                            type="email"
                                            aria-invalid={fieldState.invalid}
                                            placeholder={t("form.emailPlaceholder")}
                                            className="h-11 pl-10 pr-3.5 py-2.5 text-sm sm:text-base"
                                        />
                                    </div>
                                    {fieldState.invalid && fieldState.error?.message && (
                                        <FieldError className="text-xs text-rose-500 flex items-center gap-1">
                                            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                                            <span>{fieldState.error.message}</span>
                                        </FieldError>
                                    )}
                                </Field>
                            )}
                        />
                    </div>

                    {/* Row 2: Contact & Company Name */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        {/* Contact Number Field */}
                        <Controller
                            name="contact"
                            control={control}
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid} className="gap-1.5">
                                    <FieldLabel
                                        htmlFor="contact"
                                        className="text-xs sm:text-sm font-semibold text-slate-700"
                                    >
                                        {t("form.contactLabel")} <span className="text-rose-500">*</span>
                                    </FieldLabel>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                                            <Phone className="w-4 h-4" />
                                        </div>
                                        <Input
                                            {...field}
                                            id="contact"
                                            type="tel"
                                            aria-invalid={fieldState.invalid}
                                            placeholder={t("form.contactPlaceholder")}
                                            className="h-11 pl-10 pr-3.5 py-2.5 text-sm sm:text-base"
                                        />
                                    </div>
                                    {fieldState.invalid && fieldState.error?.message && (
                                        <FieldError className="text-xs text-rose-500 flex items-center gap-1">
                                            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                                            <span>{fieldState.error.message}</span>
                                        </FieldError>
                                    )}
                                </Field>
                            )}
                        />

                        {/* Company Name Field (Optional) */}
                        <Controller
                            name="company_name"
                            control={control}
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid} className="gap-1.5">
                                    <div className="flex items-center justify-between">
                                        <FieldLabel
                                            htmlFor="company_name"
                                            className="text-xs sm:text-sm font-semibold text-slate-700"
                                        >
                                            {t("form.companyLabel")}
                                        </FieldLabel>
                                        <span className="text-[11px] font-medium text-slate-400 bg-slate-100 px-2 py-0.5 rounded">
                                            {t("form.optionalBadge")}
                                        </span>
                                    </div>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                                            <Building2 className="w-4 h-4" />
                                        </div>
                                        <Input
                                            {...field}
                                            value={field.value ?? ""}
                                            id="company_name"
                                            type="text"
                                            aria-invalid={fieldState.invalid}
                                            placeholder={t("form.companyPlaceholder")}
                                            className="h-11 pl-10 pr-3.5 py-2.5 text-sm sm:text-base"
                                        />
                                    </div>
                                </Field>
                            )}
                        />
                    </div>

                    {/* Subject Field & Quick Pills */}
                    <Controller
                        name="subject"
                        control={control}
                        render={({ field, fieldState }) => (
                            <Field data-invalid={fieldState.invalid} className="gap-1.5">
                                <FieldLabel
                                    htmlFor="subject"
                                    className="text-xs sm:text-sm font-semibold text-slate-700"
                                >
                                    {t("form.subjectLabel")} <span className="text-rose-500">*</span>
                                </FieldLabel>
                                <div className="relative mb-1">
                                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                                        <FileText className="w-4 h-4" />
                                    </div>
                                    <Input
                                        {...field}
                                        id="subject"
                                        type="text"
                                        aria-invalid={fieldState.invalid}
                                        placeholder={t("form.subjectPlaceholder")}
                                        className="h-11 pl-10 pr-3.5 py-2.5 text-sm sm:text-base"
                                    />
                                </div>

                                {/* Quick Topics */}
                                <div className="flex flex-wrap items-center gap-1.5">
                                    <span className="text-[11px] font-medium text-slate-400 mr-1">
                                        {t("form.quickSubjectsLabel")}
                                    </span>
                                    {POPULAR_SUBJECTS.map((subj) => {
                                        const isSelected = field.value === subj;
                                        return (
                                            <Button
                                                key={subj}
                                                type="button"
                                                variant={isSelected ? "default" : "outline"}
                                                size="xs"
                                                onClick={() => field.onChange(subj)}
                                                className={`h-auto text-xs px-2.5 py-1 rounded-lg font-normal transition-all cursor-pointer ${isSelected
                                                    ? "bg-primary text-white border-primary shadow-xs hover:bg-primary/90"
                                                    : "bg-slate-50 hover:bg-slate-100 text-slate-600 border-slate-200/80"
                                                    }`}
                                            >
                                                {subj}
                                            </Button>
                                        );
                                    })}
                                </div>

                                {fieldState.invalid && fieldState.error?.message && (
                                    <FieldError className="text-xs text-rose-500 flex items-center gap-1">
                                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                                        <span>{fieldState.error.message}</span>
                                    </FieldError>
                                )}
                            </Field>
                        )}
                    />

                    {/* Message Field */}
                    <Controller
                        name="message"
                        control={control}
                        render={({ field, fieldState }) => (
                            <Field data-invalid={fieldState.invalid} className="gap-1.5">
                                <FieldLabel
                                    htmlFor="message"
                                    className="text-xs sm:text-sm font-semibold text-slate-700"
                                >
                                    {t("form.messageLabel")} <span className="text-rose-500">*</span>
                                </FieldLabel>
                                <Textarea
                                    {...field}
                                    id="message"
                                    rows={5}
                                    aria-invalid={fieldState.invalid}
                                    placeholder={t("form.messagePlaceholder")}
                                    className="min-h-32 p-3.5 text-sm sm:text-base  border-slate-200 bg-slate-50/50 text-slate-800 placeholder:text-slate-400 focus-visible:bg-white focus-visible:border-primary focus-visible:ring-primary/10 resize-y"
                                />
                                {fieldState.invalid && fieldState.error?.message && (
                                    <FieldError className="text-xs text-rose-500 flex items-center gap-1">
                                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                                        <span>{fieldState.error.message}</span>
                                    </FieldError>
                                )}
                            </Field>
                        )}
                    />

                    {/* Attachment Dropzone Field */}
                    <Controller
                        name="attachment"
                        control={control}
                        render={({ field, fieldState }) => {
                            const activeFile = field.value instanceof File ? field.value : null;

                            const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
                                e.preventDefault();
                                e.stopPropagation();
                                setIsDragging(true);
                            };

                            const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
                                e.preventDefault();
                                e.stopPropagation();
                                setIsDragging(false);
                            };

                            const handleDrop = (e: DragEvent<HTMLDivElement>) => {
                                e.preventDefault();
                                e.stopPropagation();
                                setIsDragging(false);
                                const droppedFile = e.dataTransfer.files?.[0] || null;
                                if (droppedFile) {
                                    field.onChange(droppedFile);
                                }
                            };

                            const removeFile = () => {
                                field.onChange(null);
                                if (fileInputRef.current) {
                                    fileInputRef.current.value = "";
                                }
                            };

                            return (
                                <Field data-invalid={fieldState.invalid} className="gap-1.5">
                                    <div className="flex items-center justify-between">
                                        <FieldLabel
                                            htmlFor="attachment"
                                            className="text-xs sm:text-sm font-semibold text-slate-700"
                                        >
                                            {t("form.attachmentLabel")}
                                        </FieldLabel>
                                        <span className="text-[11px] font-medium text-slate-400">
                                            Max 15MB
                                        </span>
                                    </div>

                                    {/* Hidden file input */}
                                    <Input
                                        ref={fileInputRef}
                                        id="attachment"
                                        type="file"
                                        onChange={(e) => {
                                            const chosenFile = e.target.files?.[0] || null;
                                            if (chosenFile) {
                                                field.onChange(chosenFile);
                                            }
                                        }}
                                        onBlur={field.onBlur}
                                        className="hidden"
                                        accept=".pdf,.png,.jpg,.jpeg,.webp,.svg,.dwg,.dxf,.step,.stp,.iges,.igs,.zip,.rar,.7z,.doc,.docx"
                                    />

                                    {/* Active Selected File State */}
                                    {activeFile ? (
                                        <motion.div
                                            initial={{ opacity: 0, y: 5 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            className="flex items-center justify-between p-3.5 bg-blue-300/10 border border-primary/30 rounded-md"
                                        >
                                            <div className="flex items-center gap-3 min-w-0">
                                                <div className="p-2 bg-primary text-white rounded-lg shrink-0">
                                                    <Paperclip className="w-4 h-4" />
                                                </div>
                                                <div className="min-w-0">
                                                    <p className="text-xs sm:text-sm font-semibold text-slate-800 truncate">
                                                        {activeFile.name}
                                                    </p>
                                                    <p className="text-[11px] text-slate-500">
                                                        {formatFileSize(activeFile.size)} • Ready to upload
                                                    </p>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <Button
                                                    type="button"
                                                    variant="ghost"
                                                    size="xs"
                                                    onClick={() => fileInputRef.current?.click()}
                                                    className="text-xs text-slate-600 hover:text-primary font-medium px-2 py-1 hover:bg-white rounded cursor-pointer"
                                                >
                                                    Change
                                                </Button>
                                                <Button
                                                    type="button"
                                                    variant="ghost"
                                                    size="icon-xs"
                                                    onClick={removeFile}
                                                    className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-rose-50 cursor-pointer"
                                                    title={t("form.removeFile")}
                                                >
                                                    <X className="w-4 h-4" />
                                                </Button>
                                            </div>
                                        </motion.div>
                                    ) : (
                                        /* Drag and drop box */
                                        <div
                                            onDragOver={handleDragOver}
                                            onDragLeave={handleDragLeave}
                                            onDrop={handleDrop}
                                            onClick={() => fileInputRef.current?.click()}
                                            className={`border-2 border-dashed rounded-md p-6 sm:p-8 text-center cursor-pointer transition-all ${isDragging
                                                ? "border-amber-500 bg-amber-50/50 scale-[1.01]"
                                                : "border-slate-200 hover:border-slate-300 hover:bg-slate-50/50 bg-slate-50/30"
                                                }`}
                                        >
                                            <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center mx-auto mb-3 text-slate-500 group-hover:scale-110 transition-transform">
                                                <UploadCloud className="w-6 h-6 text-primary" />
                                            </div>
                                            <p className="text-xs sm:text-sm text-slate-700 font-medium">
                                                <span className="text-primary font-semibold underline decoration-primary/40 underline-offset-4">
                                                    {t("form.dropzoneBrowse")}
                                                </span>{" "}
                                                or drag and drop files here
                                            </p>
                                            <p className="text-[11px] sm:text-xs text-slate-400 mt-1.5 max-w-md mx-auto">
                                                {t("form.attachmentHint")}
                                            </p>
                                        </div>
                                    )}

                                    {fieldState.invalid && fieldState.error?.message && (
                                        <FieldError className="text-xs text-rose-500 flex items-center gap-1">
                                            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                                            <span>{String(fieldState.error.message)}</span>
                                        </FieldError>
                                    )}
                                </Field>
                            );
                        }}
                    />

                    {/* Submit Action */}
                    <div className="pt-3">
                        <Button
                            type="submit"
                            disabled={isSubmitting}
                            className={`w-full h-auto py-4 px-6 rounded-md font-heading font-semibold text-base text-white transition-all shadow-lg flex items-center justify-center gap-2 cursor-pointer ${isSubmitting
                                ? "bg-primary/70 cursor-not-allowed"
                                : "bg-primary hover:bg-primary/95 shadow-primary/20 hover:shadow-primary/30 active:scale-[0.99]"
                                }`}
                        >
                            {isSubmitting ? (
                                <>
                                    <Loader2 className="w-5 h-5 animate-spin" />
                                    <span>{t("form.submittingButton")}</span>
                                </>
                            ) : (
                                <>
                                    <span>{t("form.submitButton")}</span>
                                    <ArrowRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" />
                                </>
                            )}
                        </Button>
                        <p className="text-[11px] text-slate-400 text-center mt-3">
                            🔒 Super Brass Industries guarantees non-disclosure and intellectual property protection for all uploaded drawings.
                        </p>
                    </div>
                </FieldGroup>
            </form>
        </div>
    );
}
