"use client";

import React from "react";
import { motion } from "framer-motion";

export default function PrivacyPolicyContent() {
    const lastUpdated = "November 2025";

    const sections = [
        {
            title: "1. Who We Are",
            content: (
                <>
                    <p className="mb-4">
                        This privacy policy applies to Virgin Gaming Fiesta powered by XeSports, operated by TechXhub DMCC and VSTAR MULTIMEDIA LLC (Virgin Megastore), registered in Dubai Multi Commodities Centre, United Arab Emirates. For privacy concerns, contact: <a href="mailto:privacy@xesports.pro" className="text-[#EF4242] hover:underline">privacy@xesports.pro</a>.
                    </p>
                </>
            ),
        },
        {
            title: "2. What Personal Data We Collect",
            content: (
                <ul className="list-disc pl-6 space-y-2 text-gray-300">
                    <li>Name, email, phone, and IGN (for registration and verification)</li>
                    <li>Gaming username, tournament records, and team information</li>
                    <li>Payment and prize distribution data</li>
                    <li>Device data (IP address, browser info), usage analytics, and location (city/country, not precise GPS)</li>
                    <li>Communications (support tickets, feedback, social handles)</li>
                    <li>With parental/guardian consent for users under 18</li>
                </ul>
            ),
        },
        {
            title: "3. Purpose of Data Collection",
            content: (
                <ul className="list-disc pl-6 space-y-2 text-gray-300">
                    <li>To manage tournament registration, eligibility, scores, and prize disbursement</li>
                    <li>To maintain user accounts and provide support</li>
                    <li>For fraud prevention, anti-cheat, and platform security</li>
                    <li>For legal and regulatory compliance with UAE law, including tax and anti-money-laundering</li>
                    <li>For sending event updates, marketing (with your opt-in consent), and service improvement</li>
                </ul>
            ),
        },
        {
            title: "4. Legal Basis & Consent",
            content: (
                <>
                    <p className="mb-4">
                        Personal data is processed based on your registration (contractual basis), legitimate business interests, and to comply with UAE law. Marketing and analytics tracking is only performed with your explicit consent. You may withdraw consent at any time.
                    </p>
                </>
            ),
        },
        {
            title: "5. Data Sharing",
            content: (
                <ul className="list-disc pl-6 space-y-2 text-gray-300">
                    <li>Shared with tournament sponsors, partners (Virgin Megastore), payment providers, and regulatory authorities as required by law (e.g. prize fulfillment and legal compliance)</li>
                    <li>Limited data shared with game publishers for ranking and eligibility checks</li>
                    <li>No selling or sharing of personal data for unrelated third-party commercial purposes</li>
                </ul>
            ),
        },
        {
            title: "6. Security and Data Retention",
            content: (
                <ul className="list-disc pl-6 space-y-2 text-gray-300">
                    <li>Data is protected with industry-standard encryption and access controls</li>
                    <li>Retained only as long as legally required (competition data for up to 5 years, financial for 7 years)</li>
                    <li>Secured against unauthorized access, and promptly deleted/anonymized when no longer needed</li>
                </ul>
            ),
        },
        {
            title: "7. Your Rights",
            content: (
                <>
                    <p className="mb-2">Under UAE PDPL, you may request:</p>
                    <ul className="list-disc pl-6 space-y-2 text-gray-300 mb-4">
                        <li>Access to your data and a portable copy</li>
                        <li>Correction or deletion (unless retention is required by law)</li>
                        <li>Restriction or objection to certain uses (e.g. marketing)</li>
                        <li>Withdrawal of consent at any time</li>
                    </ul>
                    <p>
                        Requests: <a href="mailto:privacy@xesports.pro" className="text-[#EF4242] hover:underline">privacy@xesports.pro</a>
                    </p>
                </>
            ),
        },
        {
            title: "8. Cookies and Tracking",
            content: (
                <ul className="list-disc pl-6 space-y-2 text-gray-300">
                    <li>Essential cookies are used for website function</li>
                    <li>Non-essential cookies (analytics/marketing) used only with your consent; manage via browser settings</li>
                </ul>
            ),
        },
        {
            title: "9. Children’s Data",
            content: (
                <>
                    <p className="mb-4">
                        No collection of data from children under 16 without verified parental consent. Parents can contact us to delete their child’s data.
                    </p>
                </>
            ),
        },
        {
            title: "10. Policy Changes",
            content: (
                <>
                    <p className="mb-4">
                        Material changes will be notified via website/email. Continued use of services means consent to the updated policy.
                    </p>
                </>
            ),
        },
    ];

    return (
        <div className="min-h-screen bg-[#101624] text-white pt-24 pb-16 px-6 md:px-12 lg:px-24">
            <div className="max-w-4xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <h1 className="text-4xl md:text-5xl font-bold mb-4 font-exo uppercase tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-white to-[#EF4242]">
                        Privacy Policy
                    </h1>
                    <p className="text-gray-400 mb-12">
                        Last Updated: {lastUpdated}
                    </p>
                </motion.div>

                <div className="space-y-12">
                    {sections.map((section, index) => (
                        <motion.section
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="bg-[#1A0924]/50 p-8 rounded-2xl border border-[#EF4242]/10 backdrop-blur-sm hover:border-[#EF4242]/30 transition-colors duration-300"
                        >
                            <h2 className="text-2xl font-semibold mb-6 font-exo text-[#EF4242]">
                                {section.title}
                            </h2>
                            <div className="text-gray-300 leading-relaxed font-barlow">
                                {section.content}
                            </div>
                        </motion.section>
                    ))}
                </div>
            </div>
        </div>
    );
}
