import React from "react";
import { Metadata } from "next";
import TermsConditionsContent from "./TermsConditionsContent";

export const metadata: Metadata = {
    title: "Terms & Conditions | XeSports",
    description: "Read the Terms and Conditions for using the XeSports platform and services.",
};

export default function TermsConditionsPage() {
    return <TermsConditionsContent />;
}