// src/app/(components)/shared/JoinTournamentModal.tsx
"use client";

import React, { useState, useEffect, useMemo } from "react";
import { ExModal } from "@/app/(components)/ui/ExModal";
import { FloatingLabelCalendar } from "@/app/(components)/ui/FloatingLabelCalendar";
import { FloatingLabelSelect } from "@/app/(components)/ui/FloatingLabelSelect";
import { FloatingLabelInput } from "@/app/(components)/ui/FloatingLabelInput";
import { FloatingLabelContact } from "../ui/FloatingLabelContact";
import { FloatingLabelNumber } from "../ui/FloatingLabelNumber";
import { FloatingLabelCountries } from "../ui/FloatingLabelCountries";
import { ExButton } from "@/app/(components)/ui";
import { RegistrationField } from "@/app/(data)/tournaments";

const PRIORITY_COUNTRIES = [
    "United Arab Emirates",
    "Saudi Arabia",
    "Qatar",
    "Kuwait",
    "Bahrain",
    "Oman",
    "India",
    "Pakistan",
    "Bangladesh",
];

interface JoinTournamentModalProps {
    isOpen: boolean;
    onClose: () => void;
    onJoin: (formData: Record<string, string>) => void;
    loading?: boolean;
    registrationFields: RegistrationField[];
}

export const JoinTournamentModal: React.FC<JoinTournamentModalProps> = ({
    isOpen,
    onClose,
    onJoin,
    loading = false,
    registrationFields = [],
}) => {
    const [formData, setFormData] = useState<Record<string, string>>({});
    const [errors, setErrors] = useState<Record<string, string>>({});



    // Initialize/Reset formData when registrationFields change or modal opens
    useEffect(() => {
        if (isOpen && registrationFields.length > 0) {
            const initialData: Record<string, string> = {};
            registrationFields.forEach((field) => {
                // Smart Pre-fill: Check localStorage for existing user data
                // Keys commonly used: email, fullName, username, phone, city, country
                const storedValue = localStorage.getItem(field.key);
                initialData[field.key] = storedValue || "";
            });
            setFormData(initialData);
        }
    }, [isOpen, registrationFields]);

    const handleFieldChange = (key: string, value: string) => {
        setFormData((prev) => {
            const newData = { ...prev, [key]: value };

            // Clear any fields that depend on the field that just changed,
            // if their required parent value no longer matches or they should reset.
            registrationFields.forEach(field => {
                if (field.dependsOn && field.dependsOn.field === key) {
                    // If dependsOn.value is specified, clear if it doesn't match.
                    // If dependsOn.value is NOT specified, clear if value is empty.
                    const shouldClear = field.dependsOn.value
                        ? value !== field.dependsOn.value
                        : !value;

                    if (shouldClear) {
                        newData[field.key] = "";
                    }
                }
            });

            return newData;
        });
    };

    // Visible fields based on dependsOn rules
    const visibleFields = useMemo(() => {
        return registrationFields.filter(field => {
            if (!field.dependsOn) return true;

            const parentValue = formData[field.dependsOn.field];

            // If value is specified in dependsOn, it must match exactly
            if (field.dependsOn.value) {
                return parentValue === field.dependsOn.value;
            }

            // If value is not specified, field is visible if parent has any value
            return parentValue !== undefined && parentValue !== null && parentValue !== "";
        });
    }, [registrationFields, formData]);

    const handleJoinClick = () => {
        // Validation: All visible required fields must be filled
        const isValid = visibleFields.every(field =>
            !field.required || (formData[field.key] && formData[field.key].trim() !== "")
        );

        if (isValid) {
            // Only send data for fields that were actually visible/active to API
            const submissionData: Record<string, string> = {};
            visibleFields.forEach(f => {
                submissionData[f.key] = formData[f.key];
            });
            onJoin(submissionData);
        }
    };

    // Form is valid if all visible required fields have values
    const isFormValid = visibleFields.length > 0 && visibleFields.every((field) => {
        if (!field.required) return true;
        const value = formData[field.key];
        return value !== undefined && value !== null && value.trim() !== "";
    });

    return (
        <ExModal isOpen={isOpen} onClose={onClose} title="Select Tournament Details">
            <div className="space-y-6">
                <p className="text-gray-400 text-sm italic uppercase tracking-widest leading-relaxed">
                    Please provide the following details to register for the tournament.
                </p>

                <div className="space-y-4">
                    {visibleFields.map((field, index) => {

                        //New code as per dob field added
                        // Date of Birth field
                        if (field.type === "date") {
                            return (
                                <FloatingLabelCalendar
                                    key={`${field.key}-${index}`}
                                    id={field.key}
                                    label={field.label}
                                    value={formData[field.key] || ""}
                                    onChange={(e) =>
                                        handleFieldChange(
                                            field.key,
                                            e.target.value
                                        )
                                    }
                                    max={new Date().toISOString().split("T")[0]}
                                    required={field.required}
                                />
                            );
                        }

                        // Text input field
                        if (field.type === "text") {
                            return (
                                <FloatingLabelInput
                                    key={`${field.key}-${index}`}
                                    label={field.label}
                                    value={formData[field.key] || ""}
                                    onChange={(e) => handleFieldChange(field.key, e.target.value)}
                                    placeholder={field.label}
                                />
                            );
                        }

			//Contact input field
                        if (field.type === "contact") {
                            return (
                                <FloatingLabelContact
                                    key={`${field.key}-${index}`}
                                    label={field.label}
                                    value={formData[field.key] || "+971 "}
                                    onChange={(value) =>
                                        handleFieldChange(field.key, value)
                                    }
                                    placeholder={field.label}
                                />
                            );
                        }

                        // Number field
                        if (field.type === "number") {
                            return (
                                <FloatingLabelNumber
                                    id={field.key}
                                    label={field.label}
                                    value={formData[field.key] || ""}
                                    validation={field.validation || []}
                                    error={errors[field.key]}
                                    required={field.required}
                                    onChange={(event) => {
                                        handleFieldChange(
                                            field.key,
                                            event.target.value
                                        );

                                        setErrors((previous) => ({
                                            ...previous,
                                            [field.key]: "",
                                        }));
                                    }}
                                />
                            );
                        }

                        // For Country
                        if (field.type === "country") {
                            return (
                                <FloatingLabelCountries
                                    id={field.key}
                                    label={field.label}
                                    value={formData[field.key] || ""}
                                    error={errors[field.key]}
                                    required={field.required}
                                    priorityCountries={PRIORITY_COUNTRIES}
                                    onChange={(value) => {
                                        handleFieldChange(field.key, value);

                                        setErrors((previous) => ({
                                            ...previous,
                                            [field.key]: "",
                                        }));
                                    }}
                                />
                            );
                        }

                        return (
                            <FloatingLabelSelect
                                key={`${field.key}-${index}`}
                                label={field.label}
                                options={(() => {
                                    // Priority 1: Dynamic options based on parent field value
                                    if (field.dynamicOptions && field.dependsOn) {
                                        const parentValue = formData[field.dependsOn.field];
                                        if (parentValue && field.dynamicOptions[parentValue]) {
                                            return field.dynamicOptions[parentValue].map(opt => ({
                                                value: opt,
                                                label: opt
                                            }));
                                        }
                                    }

                                    // Priority 2: Static options
                                    return (field.options || []).map((opt) => ({
                                        value: opt,
                                        label: opt,
                                    }));
                                })()}
                                value={formData[field.key] || ""}
                                onChange={(val) => handleFieldChange(field.key, val)}
                                placeholder={field.label}
                            />
                        );
                    })}

                    {registrationFields.length === 0 && (
                        <p className="text-center text-gray-500 py-4 uppercase text-xs tracking-widest">
                            No additional details required.
                        </p>
                    )}
                </div>

                <div className="pt-4">
                    <ExButton
                        onClick={handleJoinClick}
                        variant="classic"
                        size="lg"
                        disabled={!isFormValid || loading}
                        className="w-full text-center justify-center uppercase tracking-widest font-bold"
                    >
                        {loading ? "JOINING..." : "JOIN NOW"}
                    </ExButton>
                </div>

                <p className="text-[10px] text-gray-500 text-center uppercase tracking-tighter">
                    {visibleFields.some(f => f.required)
                        ? "Required fields must be completed for registration."
                        : "Click join now to complete your registration."}
                </p>
            </div>
        </ExModal>
    );
};

