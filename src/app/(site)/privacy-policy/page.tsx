import React from "react";
import { Metadata } from "next";
import PrivacyPolicyContent from "./PrivacyPolicyContent";

export const metadata: Metadata = {
    title: "Privacy Policy",
    description: "Read the SIMR Privacy Policy to understand how Techxhub DMCC collects, uses, processes, stores, shares, and protects your personal information.",
};

export default function PrivacyPolicyPage() {
    return <PrivacyPolicyContent />;
}
