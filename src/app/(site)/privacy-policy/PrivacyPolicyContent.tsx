"use client";

import React from "react";
import { motion } from "framer-motion";
import { useConsent } from "@/app/(components)/consent/ConsentProvider";

export default function PrivacyPolicyContent() {
    const { openPreferences } = useConsent();
    const lastUpdated = "December 2026";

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
            title: "7. Your Rights (GDPR & UAE PDPL)",
            content: (
                <>
                    <p className="mb-2">Under the EU General Data Protection Regulation (GDPR) and UAE PDPL, you have the right to:</p>
                    <ul className="list-disc pl-6 space-y-2 text-gray-300 mb-4">
                        <li>Access your personal data and receive a portable copy</li>
                        <li>Request correction or erasure (&ldquo;right to be forgotten&rdquo;) unless retention is required by law</li>
                        <li>Restrict or object to processing (including direct marketing and profiling)</li>
                        <li>Withdraw consent at any time without affecting prior lawful processing</li>
                        <li>Lodge a complaint with your local data protection supervisory authority (for EU/EEA residents)</li>
                    </ul>
                    <p>
                        Requests: <a href="mailto:privacy@xesports.pro" className="text-[#EF4242] hover:underline">privacy@xesports.pro</a>
                    </p>
                </>
            ),
        },
        {
            title: "8. Cookies, Third-Party Processors & Tracking",
            content: (
                <div className="space-y-4">
                    <p>
                        Non-essential cookies and tracking scripts are blocked by default until you give explicit opt-in consent. You can update or withdraw your preferences at any time using the button below.
                    </p>
                    <div className="overflow-x-auto rounded-xl border border-white/10">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-white/5 text-white">
                                <tr>
                                    <th className="py-2.5 px-3 font-semibold">Category</th>
                                    <th className="py-2.5 px-3 font-semibold">Provider / Cookies</th>
                                    <th className="py-2.5 px-3 font-semibold">Purpose</th>
                                    <th className="py-2.5 px-3 font-semibold">Consent Required</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/10 text-gray-300">
                                <tr>
                                    <td className="py-2.5 px-3 font-medium text-white">Strictly Necessary</td>
                                    <td className="py-2.5 px-3">SIMR (<code>simr_cookie_consent</code>, auth session)</td>
                                    <td className="py-2.5 px-3">Authentication, security, and remembering your cookie choices</td>
                                    <td className="py-2.5 px-3">No (Always active)</td>
                                </tr>
                                <tr>
                                    <td className="py-2.5 px-3 font-medium text-white">Analytics</td>
                                    <td className="py-2.5 px-3">Google Tag Manager &amp; Google Analytics (<code>_ga</code>, <code>_ga_*</code>, <code>_gid</code>)</td>
                                    <td className="py-2.5 px-3">Aggregated traffic measurement and site performance improvements</td>
                                    <td className="py-2.5 px-3">Yes (Opt-in)</td>
                                </tr>
                                <tr>
                                    <td className="py-2.5 px-3 font-medium text-white">Marketing</td>
                                    <td className="py-2.5 px-3">Meta Pixel (<code>_fbp</code>, <code>_fbc</code>)</td>
                                    <td className="py-2.5 px-3">Campaign measurement and relevant event advertising</td>
                                    <td className="py-2.5 px-3">Yes (Opt-in)</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <div>
                        <button
                            type="button"
                            onClick={openPreferences}
                            className="inline-flex items-center px-4 py-2 rounded-lg bg-[#FE1801] hover:bg-[#FE3B26] text-white text-xs sm:text-sm font-semibold uppercase tracking-wider transition-colors cursor-pointer"
                        >
                            Manage Cookie Preferences
                        </button>
                    </div>
                </div>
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
