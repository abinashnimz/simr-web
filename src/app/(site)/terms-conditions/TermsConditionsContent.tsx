"use client";

import React from "react";
import { motion } from "framer-motion";

export default function TermsConditionsContent() {
    const lastUpdated = "November 22, 2025";

    const sections = [
        {
            title: "Introduction",
            content: (
                <>
                    <p className="mb-4">
                        These Terms and Conditions ("Terms") govern participation in the GamingFiesta esports tournament ("Tournament") organized and operated by TechXhub DMCC (trading as "XeSports"), a company duly registered in Dubai Multi Commodities Centre, United Arab Emirates ("Organizer"), in collaboration with VSTAR MULTIMEDIA LLC (trading as "Virgin Megastore") ("Collaborating Partner").
                    </p>
                    <p>
                        By registering for or participating in the Tournament, all participants ("Participants") unconditionally agree to be bound by these Terms.
                    </p>
                </>
            ),
        },
        {
            title: "1. ELIGIBILITY AND REGISTRATION",
            content: (
                <div className="space-y-2">
                    <p>1.1 Participants must be at least sixteen (16) years of age at the time of registration.</p>
                    <p>1.2 Participants under eighteen (18) years of age must obtain parental or legal guardian consent prior to registration.</p>
                    <p>1.3 Participants must provide accurate, complete, and current registration information, including but not limited to full legal name, date of birth, contact details, and gaming credentials.</p>
                    <p>1.4 The Organizer reserves the absolute right to verify the identity and eligibility of any Participant and to disqualify any Participant who fails to provide satisfactory documentation upon request.</p>
                </div>
            ),
        },
        {
            title: "2. TOURNAMENT RULES AND CONDUCT",
            content: (
                <div className="space-y-2">
                    <p>2.1 Participants must comply with all Tournament rules, game-specific regulations, and instructions from Tournament administrators at all times.</p>
                    <p>2.2 Participants are strictly prohibited from engaging in cheating, hacking, exploiting game bugs, collusion, match-fixing, or any other form of fraudulent or unfair conduct.</p>
                    <p>2.3 Participants shall not use language or conduct that is obscene, abusive, hateful, discriminatory, threatening, defamatory, or otherwise objectionable during any Tournament activity.</p>
                    <p>2.4 Betting or wagering on Tournament matches by Participants, team members, or any person associated with participating teams is strictly prohibited.</p>
                    <p>2.5 Violation of conduct rules may result in immediate disqualification, forfeiture of prizes, and potential legal action.</p>
                </div>
            ),
        },
        {
            title: "3. DATA COLLECTION, PROCESSING, AND SHARING",
            content: (
                <div className="space-y-2">
                    <p>3.1 <strong>Definitions.</strong> For purposes of this section, "Personal Data" means any information relating to an identified or identifiable Participant, including but not limited to name, contact information, identification documents, gameplay data, photographs, and video recordings.</p>
                    <p>3.2 <strong>Data Collection.</strong> By participating in the Tournament, Participants expressly consent to the collection and processing of their Personal Data by both the Organizer and the Collaborating Partner for purposes including but not limited to Tournament administration, prize distribution, marketing, promotional activities, and compliance with applicable laws.</p>
                    <p>3.3 <strong>Data Sharing Between Parties.</strong> Participants acknowledge and consent that Personal Data collected during the Tournament will be shared between TechXhub DMCC (XeSports) and VSTAR MULTIMEDIA LLC (Virgin Megastore) for the purposes specified herein.</p>
                    <p>3.4 <strong>Data Protection Compliance.</strong> Both the Organizer and Collaborating Partner undertake to process all Personal Data in accordance with UAE Federal Decree-Law No. 45 of 2021 on the Protection of Personal Data and all applicable data protection regulations, including those specific to DMCC free zone.</p>
                    <p>3.5 <strong>Data Security.</strong> Reasonable technical and organizational measures shall be implemented to protect Personal Data against unauthorized access, disclosure, alteration, or destruction.</p>
                    <p>3.6 <strong>Third-Party Disclosure.</strong> Personal Data may be disclosed to third parties including sponsors, service providers, regulatory authorities, and law enforcement agencies where required for Tournament operations or by applicable law.</p>
                    <p>3.7 <strong>Participant Rights.</strong> Participants have the right to access, correct, or request deletion of their Personal Data, subject to legal and operational requirements, by contacting the Organizer at the address specified in Section 11 herein.</p>
                </div>
            ),
        },
        {
            title: "4. INTELLECTUAL PROPERTY RIGHTS",
            content: (
                <div className="space-y-2">
                    <p>4.1 All intellectual property rights in and to the Tournament, including but not limited to trademarks, logos, tournament names, broadcast content, photographs, video recordings, and promotional materials, shall be the sole and exclusive property of the Organizer and/or the Collaborating Partner.</p>
                    <p>4.2 Participants grant the Organizer and Collaborating Partner a perpetual, irrevocable, worldwide, royalty-free license to use, reproduce, modify, distribute, and display their name, likeness, voice, gameplay footage, and any content created during the Tournament for promotional, marketing, and commercial purposes.</p>
                    <p>4.3 Participants represent and warrant that their participation does not infringe upon any third-party intellectual property rights.</p>
                </div>
            ),
        },
        {
            title: "5. PRIZES AND AWARDS",
            content: (
                <div className="space-y-2">
                    <p>5.1 Prize structure, amounts, and distribution methods shall be determined solely by the Organizer and communicated to Participants prior to Tournament commencement.</p>
                    <p>5.2 Winners must provide all required documentation, including valid identification, tax information, and signed prize acceptance forms, within the timeframe specified by the Organizer.</p>
                    <p>5.3 Failure to provide required documentation or respond to prize notification within the specified timeframe may result in forfeiture of prizes, and alternate winners may be selected at the Organizer's sole discretion.</p>
                    <p>5.4 All applicable taxes, duties, and charges relating to prize receipt are the sole responsibility of the Participant.</p>
                </div>
            ),
        },
        {
            title: "6. LIABILITY AND INDEMNIFICATION",
            content: (
                <div className="space-y-2">
                    <p>6.1 <strong>Limitation of Liability.</strong> TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, NEITHER THE ORGANIZER NOR THE COLLABORATING PARTNER SHALL BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, INCLUDING BUT NOT LIMITED TO LOSS OF PROFITS, LOSS OF DATA, OR BUSINESS INTERRUPTION, ARISING OUT OF OR RELATING TO PARTICIPATION IN THE TOURNAMENT, REGARDLESS OF THE THEORY OF LIABILITY.</p>
                    <p>6.2 <strong>Assumption of Risk.</strong> Participants acknowledge and assume all risks associated with Tournament participation, including risks of personal injury, equipment damage, and financial loss.</p>
                    <p>6.3 <strong>Indemnification.</strong> Participants agree to indemnify, defend, and hold harmless the Organizer, Collaborating Partner, their affiliates, officers, directors, employees, agents, and sponsors from and against any and all claims, liabilities, damages, losses, costs, and expenses (including reasonable legal fees) arising from or relating to the Participant's breach of these Terms, violation of applicable laws, or infringement of third-party rights.</p>
                </div>
            ),
        },
        {
            title: "7. MODIFICATIONS AND CANCELLATION",
            content: (
                <div className="space-y-2">
                    <p>7.1 The Organizer reserves the absolute right to modify, postpone, suspend, or cancel the Tournament, in whole or in part, at any time and for any reason, including but not limited to technical difficulties, regulatory requirements, force majeure events, or insufficient participation.</p>
                    <p>7.2 The Organizer may amend these Terms at any time by posting revised Terms on the official Tournament platform, and continued participation shall constitute acceptance of such amendments.</p>
                    <p>7.3 In the event of Tournament cancellation, the Organizer shall have no liability beyond refund of any entry fees actually paid by Participants, if applicable.</p>
                </div>
            ),
        },
        {
            title: "8. GOVERNING LAW AND DISPUTE RESOLUTION",
            content: (
                <div className="space-y-2">
                    <p>8.1 <strong>Governing Law.</strong> These Terms shall be governed by and construed in accordance with the laws of the United Arab Emirates and the regulations applicable within the Dubai Multi Commodities Centre (DMCC).</p>
                    <p>8.2 <strong>Dispute Resolution.</strong> Any dispute, controversy, or claim arising out of or relating to these Terms or the Tournament, including the validity, interpretation, performance, breach, or termination thereof, shall be referred to and finally resolved by arbitration in accordance with the arbitration rules of the Dubai International Arbitration Centre (DIAC).</p>
                    <p>8.3 <strong>Arbitration Seat.</strong> The seat of arbitration shall be Dubai, United Arab Emirates, and proceedings shall be conducted in the English language.</p>
                </div>
            ),
        },
        {
            title: "9. CONFIDENTIALITY",
            content: (
                <div className="space-y-2">
                    <p>9.1 Participants shall maintain strict confidentiality regarding any non-public information disclosed by the Organizer or Collaborating Partner in connection with the Tournament, including but not limited to Tournament strategies, technical specifications, and business information.</p>
                    <p>9.2 This confidentiality obligation shall survive termination or completion of the Tournament and shall continue for a period of two (2) years thereafter.</p>
                </div>
            ),
        },
        {
            title: "10. REGULATORY COMPLIANCE",
            content: (
                <div className="space-y-2">
                    <p>10.1 The Tournament is conducted in compliance with all applicable laws and regulations of the United Arab Emirates, including those pertaining to commercial gaming activities as regulated by the General Commercial Gaming Regulatory Authority (GCGRA) where applicable.</p>
                    <p>10.2 The Tournament is skill-based and does not constitute gambling, betting, or any chance-based activity prohibited under UAE law.</p>
                    <p>10.3 Participants must comply with all applicable anti-money laundering and counter-terrorism financing regulations.</p>
                </div>
            ),
        },
        {
            title: "11. NOTICES AND COMMUNICATIONS",
            content: (
                <div className="space-y-2">
                    <p>11.1 All notices, communications, and official Tournament announcements shall be provided through the official Tournament platform, email, or other electronic means designated by the Organizer.</p>
                    <p>11.2 Participants are responsible for monitoring official communication channels and ensuring their contact information remains current and accurate.</p>
                    <p>11.3 For inquiries or concerns regarding these Terms or the Tournament, Participants may contact:</p>
                    <div className="pl-4 mt-2 text-gray-400">
                        <p>TechXhub DMCC (XeSports)</p>
                        <p>Dubai Multi Commodities Centre</p>
                        <p>Dubai, United Arab Emirates</p>
                        <p>Email: <a href="mailto:support@xesports.com" className="text-[#EF4242] hover:underline">support@xesports.com</a></p>
                    </div>
                </div>
            ),
        },
        {
            title: "12. GENERAL PROVISIONS",
            content: (
                <div className="space-y-2">
                    <p>12.1 <strong>Severability.</strong> If any provision of these Terms is determined to be invalid, unlawful, or unenforceable to any extent, such provision shall be severed, and the remaining provisions shall continue in full force and effect to the maximum extent permitted by law.</p>
                    <p>12.2 <strong>Waiver.</strong> No waiver of any provision of these Terms shall be deemed or shall constitute a waiver of any other provision, nor shall any waiver constitute a continuing waiver unless expressly provided in writing.</p>
                    <p>12.3 <strong>Entire Agreement.</strong> These Terms, together with any supplementary rules or regulations published by the Organizer, constitute the entire agreement between the parties concerning the subject matter hereof and supersede all prior agreements, understandings, negotiations, and discussions.</p>
                    <p>12.4 <strong>No Third-Party Rights.</strong> These Terms do not confer any rights or remedies upon any person or entity other than the parties hereto and their respective successors and permitted assigns.</p>
                    <p>12.5 <strong>Assignment.</strong> Participants may not assign or transfer any rights or obligations under these Terms without the prior written consent of the Organizer.</p>
                    <p>12.6 <strong>Independent Contractor.</strong> The relationship between Participants and the Organizer is that of independent contractors, and nothing in these Terms shall be construed to create an employment, agency, partnership, or joint venture relationship.</p>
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
                        Terms & Conditions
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
