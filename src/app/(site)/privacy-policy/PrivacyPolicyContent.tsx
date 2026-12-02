"use client";

import React from "react";
import { motion } from "framer-motion";
import { useConsent } from "@/app/(components)/consent/ConsentProvider";

export default function PrivacyPolicyContent() {
    const { openPreferences } = useConsent();
    const lastUpdated = "1 December 2026";

    const sections = [
        {
            title: "1. Who We Are",
            content: (
                <div className="space-y-4">
                    <p>
                        SIMR is a sim racing competition platform owned and operated by Techxhub DMCC, registered in Dubai Multi Commodities Centre (DMCC), United Arab Emirates.
                    </p>
                    <p>
                        This Privacy Policy explains how we collect, use, process, store, share and protect your personal information when you access our website, create an account, register for events or tournaments, or use any of our services.
                    </p>
                    <p>
                        For any privacy-related questions or concerns, please contact us at{" "}
                        <a href="mailto:support@xesports.pro" className="text-[#EF4242] hover:underline">
                            support@xesports.pro
                        </a>.
                    </p>
                </div>
            ),
        },
        {
            title: "2. What Personal Data We Collect",
            content: (
                <div className="space-y-4">
                    <p>
                        Depending on the services you use and the events you participate in, we may collect the following categories of personal information:
                    </p>
                    <ul className="list-disc pl-6 space-y-2 text-gray-300">
                        <li><strong className="text-white">Personal Information:</strong> First name, last name, email address, phone number, date of birth, gender, nationality, city and country.</li>
                        <li><strong className="text-white">Account Information:</strong> Username, profile picture, account credentials and account preferences.</li>
                        <li><strong className="text-white">Social Login Information:</strong> Name, email address, profile picture and account identifier provided by an authorized third-party authentication service.</li>
                        <li><strong className="text-white">Gaming Information:</strong> Gaming usernames, in-game identifiers, gaming platforms, team information and player profiles.</li>
                        <li><strong className="text-white">Competition Information:</strong> Event registrations, tournament participation, lap times, scores, rankings, leaderboard records and competition results.</li>
                        <li><strong className="text-white">Student Information:</strong> School name, student identification number, class or grade, and parent or guardian contact information, where required for school-based competitions.</li>
                        <li><strong className="text-white">Payment and Prize Information:</strong> Information necessary for processing applicable payments, prize distribution and identity verification.</li>
                        <li><strong className="text-white">Technical Information:</strong> IP address, browser type, device information, operating system and website usage data.</li>
                        <li><strong className="text-white">Communication Information:</strong> Support requests, feedback, inquiries and other communications submitted through our platform.</li>
                        <li><strong className="text-white">Media Content:</strong> Photographs, videos and competition recordings, where applicable and subject to appropriate permissions.</li>
                    </ul>
                    <p>
                        We collect only the personal information reasonably necessary to provide our services, administer competitions and fulfill our legal obligations.
                    </p>
                </div>
            ),
        },
        {
            title: "3. Purpose of Data Collection",
            content: (
                <div className="space-y-4">
                    <p>We use personal information for the following purposes:</p>
                    <ul className="list-disc pl-6 space-y-2 text-gray-300">
                        <li>Creating, verifying and managing user accounts.</li>
                        <li>Processing event and tournament registrations.</li>
                        <li>Verifying participant identity, age and competition eligibility.</li>
                        <li>Managing gaming and sim racing competitions, schedules and results.</li>
                        <li>Recording lap times, scores, rankings and leaderboard positions.</li>
                        <li>Managing teams and participant profiles.</li>
                        <li>Facilitating prize distribution and applicable payments.</li>
                        <li>Providing customer support and responding to inquiries.</li>
                        <li>Sending account notifications, registration confirmations and important event updates.</li>
                        <li>Preventing fraud, cheating, unauthorized access and misuse of the platform.</li>
                        <li>Improving website functionality, performance and user experience.</li>
                        <li>Sending promotional communications where the user has provided consent or where otherwise permitted by applicable law.</li>
                        <li>Complying with applicable legal and regulatory obligations.</li>
                    </ul>
                </div>
            ),
        },
        {
            title: "4. Data Protection Legislation, Legal Basis and Consent",
            content: (
                <div className="space-y-6">
                    <div className="space-y-3">
                        <h3 className="text-lg font-semibold text-white">4.1. Applicable Data Protection Legislation</h3>
                        <p>
                            For the purposes of this Privacy Policy, &ldquo;Data Protection Legislation&rdquo; means all applicable data protection and privacy legislation in force from time to time in the United Arab Emirates, including Federal Decree-Law No. 45 of 2021 Regarding the Protection of Personal Data (UAE PDPL), as amended, supplemented or replaced from time to time, together with any applicable implementing regulations, executive regulations and regulatory requirements or guidance issued by competent regulatory authorities.
                        </p>
                        <p>
                            Techxhub DMCC, as the owner and operator of SIMR, is committed to processing personal data in accordance with applicable Data Protection Legislation, including the General Data Protection Regulation (EU) 2016/679 (GDPR), where applicable.
                        </p>
                    </div>

                    <div className="space-y-3">
                        <h3 className="text-lg font-semibold text-white">4.2. Legal Basis for Processing Personal Data</h3>
                        <p>
                            Depending on the purpose of processing and applicable Data Protection Legislation, we process personal data based on one or more of the following lawful grounds:
                        </p>
                        <ul className="list-disc pl-6 space-y-2 text-gray-300">
                            <li><strong className="text-white">Consent:</strong> Where you have provided freely given, informed, specific and unambiguous consent to the processing of your personal data.</li>
                            <li><strong className="text-white">Contractual Necessity:</strong> Where processing is necessary to provide our services, manage user accounts, process tournament registrations or fulfill contractual obligations.</li>
                            <li><strong className="text-white">Legal Obligations:</strong> Where processing is necessary to comply with applicable laws, regulations or binding legal requirements.</li>
                            <li><strong className="text-white">Legitimate Interests:</strong> Where expressly permitted under applicable Data Protection Legislation and where such interests do not override your rights and freedoms.</li>
                            <li><strong className="text-white">Protection of Vital Interests:</strong> Where processing is necessary to protect the life, health or safety of an individual, as permitted by applicable law.</li>
                            <li><strong className="text-white">Other Lawful Grounds:</strong> Where processing is otherwise authorized under applicable Data Protection Legislation.</li>
                        </ul>
                    </div>

                    <div className="space-y-3">
                        <h3 className="text-lg font-semibold text-white">4.3. Consent and Withdrawal</h3>
                        <p>
                            Where consent is required, SIMR will obtain your consent before processing your personal data for the relevant purpose.
                        </p>
                        <p>
                            Non-essential analytics cookies, marketing cookies and promotional communications requiring consent will only be activated or initiated after obtaining your explicit consent.
                        </p>
                        <p>
                            You have the right to withdraw your consent at any time. Withdrawal of consent will not affect the lawfulness of any processing carried out before such withdrawal.
                        </p>
                        <p>
                            To withdraw your consent or exercise your data protection rights, you may contact us at{" "}
                            <a href="mailto:support@xesports.pro" className="text-[#EF4242] hover:underline">
                                support@xesports.pro
                            </a>{" "}
                            or manage your preferences through the applicable settings available on our website.
                        </p>
                    </div>
                </div>
            ),
        },
        {
            title: "5. Data Sharing and Disclosure",
            content: (
                <div className="space-y-4">
                    <p>Techxhub DMCC does not sell or rent your personal information to third parties.</p>
                    <p>We may share limited personal information with authorized recipients where necessary, including:</p>
                    <ul className="list-disc pl-6 space-y-2 text-gray-300">
                        <li>Tournament organizers and event management personnel.</li>
                        <li>Authorized event partners and competition officials for event administration and eligibility verification.</li>
                        <li>Gaming platforms and game publishers for competition-related verification.</li>
                        <li>Technology service providers responsible for hosting, data storage, authentication, communications and platform operations.</li>
                        <li>Payment and prize fulfillment service providers, where applicable.</li>
                        <li>Government authorities, regulatory bodies and law enforcement agencies where disclosure is legally required.</li>
                    </ul>
                    <p>
                        We limit such disclosures to information necessary for the relevant purpose and require service providers to implement appropriate confidentiality and data protection safeguards.
                    </p>
                    <p>We do not share personal information for unrelated third-party commercial purposes.</p>
                </div>
            ),
        },
        {
            title: "6. Public Profiles and Leaderboards",
            content: (
                <div className="space-y-4">
                    <p>
                        As part of SIMR&rsquo;s competition services, certain participant information may be publicly displayed on the website, including:
                    </p>
                    <ul className="list-disc pl-6 space-y-2 text-gray-300">
                        <li>Display names and gaming usernames.</li>
                        <li>Profile pictures.</li>
                        <li>Team names.</li>
                        <li>Competition rankings and positions.</li>
                        <li>Lap times, scores and tournament results.</li>
                        <li>Event participation records.</li>
                    </ul>
                    <p>
                        Such information is displayed for competition administration, transparency and participant recognition.
                    </p>
                    <p>
                        Private contact information, dates of birth, account credentials, student identification numbers and payment information are not intended for public display.
                    </p>
                    <p>
                        Additional safeguards are applied to the publication of children&rsquo;s personal information, where applicable.
                    </p>
                </div>
            ),
        },
        {
            title: "7. Data Security and Retention",
            content: (
                <div className="space-y-4">
                    <p>
                        We implement appropriate technical and organizational measures designed to protect personal information against unauthorized access, disclosure, alteration, loss or destruction.
                    </p>
                    <p>These measures may include:</p>
                    <ul className="list-disc pl-6 space-y-2 text-gray-300">
                        <li>Secure HTTPS connections and encryption where appropriate.</li>
                        <li>Secure password storage.</li>
                        <li>Restricted access to personal information.</li>
                        <li>Authentication and authorization controls.</li>
                        <li>Security monitoring and vulnerability management.</li>
                        <li>Secure data storage and backup procedures.</li>
                    </ul>
                    <p>
                        Personal information is retained only for as long as reasonably necessary to fulfill the purposes described in this Privacy Policy, including account management, competition administration, dispute resolution and compliance with legal obligations.
                    </p>
                    <p>
                        Competition records may be retained for historical rankings, tournament records and statistical purposes where legally permitted.
                    </p>
                    <p>
                        Financial and transaction records may be retained for periods required by applicable laws.
                    </p>
                    <p>
                        When personal information is no longer required, it will be securely deleted or anonymized, subject to applicable legal and operational requirements.
                    </p>
                    <p>
                        Although we take reasonable measures to protect personal information, no internet-based service can guarantee absolute security.
                    </p>
                </div>
            ),
        },
        {
            title: "8. International Data Transfers",
            content: (
                <div className="space-y-4">
                    <p>
                        Personal information may be stored or processed in countries outside your country of residence, depending on the location of our infrastructure and authorized service providers.
                    </p>
                    <p>
                        Where personal information is transferred internationally, we implement appropriate safeguards and lawful transfer mechanisms as required by applicable data protection laws.
                    </p>
                    <p>
                        We take reasonable steps to ensure that transferred personal information receives an appropriate level of protection.
                    </p>
                </div>
            ),
        },
        {
            title: "9. Your Privacy Rights",
            content: (
                <div className="space-y-4">
                    <p>Subject to applicable data protection laws, you may have the right to:</p>
                    <ul className="list-disc pl-6 space-y-2 text-gray-300">
                        <li>Access your personal information.</li>
                        <li>Request a copy of your personal information.</li>
                        <li>Correct inaccurate or incomplete personal information.</li>
                        <li>Request deletion of your personal information.</li>
                        <li>Restrict certain processing activities.</li>
                        <li>Object to certain uses of your personal information.</li>
                        <li>Request data portability, where applicable.</li>
                        <li>Withdraw previously provided consent.</li>
                        <li>Opt out of promotional communications.</li>
                        <li>Lodge a complaint with the relevant data protection authority.</li>
                    </ul>
                    <p>
                        Certain requests may be subject to identity verification, legal retention requirements and other applicable exceptions.
                    </p>
                    <p>
                        To exercise your privacy rights, please contact{" "}
                        <a href="mailto:support@xesports.pro" className="text-[#EF4242] hover:underline">
                            support@xesports.pro
                        </a>.
                    </p>
                    <p>We will respond within the timeframes required by applicable data protection laws.</p>
                </div>
            ),
        },
        {
            title: "10. Cookies and Tracking Technologies",
            content: (
                <div className="space-y-4">
                    <p>
                        SIMR uses cookies and similar technologies to support website functionality, security and user experience.
                    </p>
                    <p>We may use the following categories of cookies:</p>
                    <ul className="list-disc pl-6 space-y-2 text-gray-300">
                        <li><strong className="text-white">Essential Cookies:</strong> Required for website functionality, authentication, session management and security.</li>
                        <li><strong className="text-white">Functional Cookies:</strong> Used to remember user preferences and improve website functionality.</li>
                        <li><strong className="text-white">Analytics Cookies:</strong> Used to understand website traffic, visitor interactions and platform performance.</li>
                        <li><strong className="text-white">Marketing Cookies:</strong> Used to measure promotional campaigns and deliver relevant advertising, where applicable.</li>
                    </ul>
                    <p>Non-essential cookies are used only after obtaining your consent.</p>
                    <p>
                        You may accept, reject or customize non-essential cookie preferences through our cookie consent mechanism. You may also withdraw or modify your consent at any time through the website&rsquo;s cookie settings.
                    </p>
                    <p>
                        You can additionally manage cookies through your browser settings. Disabling certain cookies may affect website functionality.
                    </p>
                    <div className="pt-2">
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
            title: "11. Children's Privacy and Parental Consent",
            content: (
                <div className="space-y-4">
                    <p>
                        SIMR may provide sim racing competitions designed for school students and participants under the age of 16.
                    </p>
                    <p>
                        Where parental or legal guardian consent is required, such consent must be obtained before collecting or processing the child&rsquo;s personal information.
                    </p>
                    <p>
                        Parents or legal guardians may be required to provide their contact information, verify their relationship with the child and authorize the child&rsquo;s registration and participation.
                    </p>
                    <p>
                        We collect only the information necessary for student registration, eligibility verification, competition participation, safety and event administration.
                    </p>
                    <p>
                        We do not knowingly collect personal information from children below the applicable legal age of consent without obtaining the required parental or legal guardian authorization.
                    </p>
                    <p>
                        Children&rsquo;s personal information will not be used for behavioral advertising or unrelated marketing purposes.
                    </p>
                    <p>
                        Parents and legal guardians may request access to, correction of or deletion of their child&rsquo;s personal information, or withdraw their consent, by contacting{" "}
                        <a href="mailto:support@xesports.pro" className="text-[#EF4242] hover:underline">
                            support@xesports.pro
                        </a>.
                    </p>
                </div>
            ),
        },
        {
            title: "12. Third-Party Services and External Links",
            content: (
                <div className="space-y-4">
                    <p>
                        Our website may contain links to external websites, gaming platforms, authentication services or other third-party services.
                    </p>
                    <p>These services may operate under their own privacy policies and terms of use.</p>
                    <p>
                        Techxhub DMCC is not responsible for the independent privacy practices or content of external websites. We encourage users to review the applicable privacy policies before providing personal information to such services.
                    </p>
                </div>
            ),
        },
        {
            title: "13. Changes to This Privacy Policy",
            content: (
                <div className="space-y-4">
                    <p>
                        We may update this Privacy Policy periodically to reflect changes in our services, technology, operational practices or applicable legal requirements.
                    </p>
                    <p>
                        The updated Privacy Policy will be published on our website with a revised &ldquo;Last Updated&rdquo; date.
                    </p>
                    <p>
                        Where material changes affect your privacy rights or how we process your personal information, we will provide appropriate notice through our website, email or other suitable communication channels.
                    </p>
                    <p>
                        Where required by applicable law, we will obtain fresh consent before implementing changes that require it.
                    </p>
                </div>
            ),
        },
        {
            title: "14. Contact Information",
            content: (
                <div className="space-y-4">
                    <p>
                        If you have any questions, concerns, complaints or requests regarding this Privacy Policy or the processing of your personal information, please contact us using the details below.
                    </p>
                    <div className="space-y-1.5 text-gray-300 pl-4 border-l-2 border-[#EF4242]/40">
                        <p><strong className="text-white">Company Name:</strong> Techxhub DMCC</p>
                        <p><strong className="text-white">Platform Name:</strong> SIMR</p>
                        <p><strong className="text-white">Registered Location:</strong> Dubai Multi Commodities Centre, Dubai, United Arab Emirates</p>
                        <p>
                            <strong className="text-white">Website:</strong>{" "}
                            <a href="https://simr.xesports.pro" target="_blank" rel="noopener noreferrer" className="text-[#EF4242] hover:underline">
                                https://simr.xesports.pro
                            </a>
                        </p>
                        <p>
                            <strong className="text-white">Support Email:</strong>{" "}
                            <a href="mailto:support@xesports.pro" className="text-[#EF4242] hover:underline">
                                support@xesports.pro
                            </a>
                        </p>
                    </div>
                </div>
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
                    <div className="text-gray-400 mb-12 space-y-1 text-sm sm:text-base">
                        <p><strong className="text-white/90">Platform:</strong> SIMR</p>
                        <p>
                            <strong className="text-white/90">Website:</strong>{" "}
                            <a href="https://simr.xesports.pro" target="_blank" rel="noopener noreferrer" className="text-[#EF4242] hover:underline">
                                https://simr.xesports.pro
                            </a>
                        </p>
                        <p><strong className="text-white/90">Company:</strong> Techxhub DMCC</p>
                        <p><strong className="text-white/90">Last Updated:</strong> {lastUpdated}</p>
                    </div>
                </motion.div>

                <div className="space-y-8">
                    {sections.map((section, index) => (
                        <motion.section
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: Math.min(index * 0.04, 0.2) }}
                            className="bg-[#1A0924]/50 p-6 sm:p-8 rounded-2xl border border-[#EF4242]/10 backdrop-blur-sm hover:border-[#EF4242]/30 transition-colors duration-300"
                        >
                            <h2 className="text-xl sm:text-2xl font-semibold mb-5 font-exo text-[#EF4242]">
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
