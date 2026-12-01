import React from "react";
import { Metadata } from "next";
import OurPartnerContent from "@/app/(site)/ourpartner/OurPartnerContent";

export const metadata: Metadata = {
    title: "Our Partners",
    description: "Meet the partners trusted by XeSports.",
};

export default function OurPartnerPage() {
    return <OurPartnerContent />;
}
