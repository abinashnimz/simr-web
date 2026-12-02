import React from "react";
import { Metadata } from "next";
import TermsConditionsContent from "./TermsConditionsContent";

export const metadata: Metadata = {
    title: "Terms & Conditions",
    description: "Read the Terms and Conditions governing access to and use of the SIMR website, platform, services, events, tournaments, and competitions operated by Techxhub DMCC.",
};

export default function TermsConditionsPage() {
    return <TermsConditionsContent />;
}
