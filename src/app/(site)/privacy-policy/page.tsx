import React from "react";
import { Metadata } from "next";
import PrivacyPolicyContent from "./PrivacyPolicyContent";

export const metadata: Metadata = {
    title: "Privacy Policy | XeSports",
    description: "Read our Privacy Policy to understand how XeSports collects, uses, and protects your personal information.",
};

export default function PrivacyPolicyPage() {
    return <PrivacyPolicyContent />;
}
