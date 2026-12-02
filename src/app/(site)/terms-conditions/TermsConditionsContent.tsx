"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function TermsConditionsContent() {
    const lastUpdated = "1 December 2026";

    const sections = [
        {
            title: "INTRODUCTION",
            content: (
                <div className="space-y-4">
                    <p>
                        These Terms and Conditions (&ldquo;Terms&rdquo;) govern access to and use of the SIMR website, platform, services, events, tournaments and competitions operated by Techxhub DMCC, a company duly registered in Dubai Multi Commodities Centre (DMCC), United Arab Emirates (&ldquo;Company&rdquo;, &ldquo;Organizer&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo; or &ldquo;our&rdquo;).
                    </p>
                    <p>
                        SIMR (&ldquo;Platform&rdquo;) provides sim racing services, including user registration, event management, tournament participation, time trials, competitive racing, leaderboards, rankings and other related activities.
                    </p>
                    <p>
                        By accessing the Platform, creating an account, registering for an event or participating in any competition, you (&ldquo;User&rdquo;, &ldquo;Participant&rdquo; or &ldquo;you&rdquo;) agree to be bound by these Terms and any applicable supplementary rules, regulations and policies published by the Organizer.
                    </p>
                    <p>
                        If you do not agree to these Terms, you must not access or use the relevant services or participate in any competition.
                    </p>
                </div>
            ),
        },
        {
            title: "1. DEFINITIONS",
            content: (
                <div className="space-y-3">
                    <p>
                        <strong className="text-white">1.1. Platform:</strong> Refers to SIMR, accessible at{" "}
                        <a href="https://simr.xesports.pro" target="_blank" rel="noopener noreferrer" className="text-[#EF4242] hover:underline">
                            https://simr.xesports.pro
                        </a>
                        , including its associated services, features and functionalities.
                    </p>
                    <p><strong className="text-white">1.2. Organizer:</strong> Refers to Techxhub DMCC, the owner and operator of SIMR.</p>
                    <p><strong className="text-white">1.3. User:</strong> Refers to any individual accessing, browsing, registering for or using the Platform.</p>
                    <p><strong className="text-white">1.4. Participant:</strong> Refers to any registered individual or team participating in an event, tournament, competition or activity conducted through the Platform.</p>
                    <p><strong className="text-white">1.5. Event or Tournament:</strong> Refers to any online or offline sim racing, competition, time trial, championship, qualifying session or related activity organized or administered through SIMR.</p>
                    <p><strong className="text-white">1.6. Guardian:</strong> Refers to a parent or legally authorized guardian responsible for providing consent and authorization for a minor&rsquo;s registration or participation.</p>
                    <p><strong className="text-white">1.7. Personal Data:</strong> Means any information relating to an identified or identifiable natural person, as defined under applicable Data Protection Legislation.</p>
                    <p><strong className="text-white">1.8. Data Protection Legislation:</strong> Means all applicable data protection and privacy legislation in force from time to time in the United Arab Emirates, including Federal Decree-Law No. 45 of 2021 Regarding the Protection of Personal Data, as amended, supplemented or replaced from time to time, together with any applicable implementing regulations and regulatory requirements or guidance issued by competent regulatory authorities, and any other applicable data protection legislation, including the General Data Protection Regulation (EU) 2016/679 (GDPR), where applicable.</p>
                </div>
            ),
        },
        {
            title: "2. ELIGIBILITY AND REGISTRATION",
            content: (
                <div className="space-y-3">
                    <p><strong className="text-white">2.1.</strong> Users must satisfy the minimum age, residency, nationality, skill level and other eligibility requirements specified for each Event or Tournament.</p>
                    <p><strong className="text-white">2.2.</strong> Participants under eighteen (1) years of age must obtain parental or legal guardian authorization prior to participation, subject to applicable legal requirements.</p>
                    <p><strong className="text-white">2.3.</strong> For school-based, junior or student competitions, registration may be completed or authorized by a parent, legal guardian or other legally authorized representative through the registration process designated by the Organizer.</p>
                    <p><strong className="text-white">2.4.</strong> Users must provide accurate, complete and current registration information, including, where applicable, their full legal name, date of birth, contact information, nationality, gaming credentials, school information and other information necessary to establish eligibility.</p>
                    <p><strong className="text-white">2.5.</strong> The Organizer reserves the right to request appropriate documentation to verify a Participant&rsquo;s identity, age, eligibility or parental authorization.</p>
                    <p><strong className="text-white">2.6.</strong> Providing false, misleading, incomplete or fraudulent information may result in rejection of registration, account suspension, disqualification or forfeiture of prizes, subject to applicable law.</p>
                    <p><strong className="text-white">2.7.</strong> Registration for an Event or Tournament does not automatically guarantee participation. Participation may be subject to availability, eligibility verification, qualification requirements and confirmation by the Organizer.</p>
                    <p><strong className="text-white">2.8.</strong> Additional eligibility requirements may apply to individual Events or Tournaments and will be communicated through the relevant event rules.</p>
                </div>
            ),
        },
        {
            title: "3. USER ACCOUNTS AND ACCOUNT SECURITY",
            content: (
                <div className="space-y-3">
                    <p><strong className="text-white">3.1.</strong> Users may be required to create an account to access certain features, register for Events or Tournaments, maintain player profiles or participate in competitions.</p>
                    <p><strong className="text-white">3.2.</strong> Account registration may be completed through the registration methods and authorized third-party authentication services made available on the Platform.</p>
                    <p><strong className="text-white">3.3.</strong> Users are responsible for maintaining the confidentiality and security of their account credentials.</p>
                    <p><strong className="text-white">3.4.</strong> Users must not sell, transfer, share or otherwise provide unauthorized access to their accounts.</p>
                    <p><strong className="text-white">3.5.</strong> Creating multiple accounts for the purpose of obtaining an unfair competitive advantage, bypassing restrictions, manipulating rankings or claiming multiple prizes is strictly prohibited.</p>
                    <p><strong className="text-white">3.6.</strong> Users must promptly notify the Organizer of any suspected unauthorized access, account compromise or security incident.</p>
                    <p><strong className="text-white">3.7.</strong> The Organizer reserves the right to restrict, suspend or terminate accounts where reasonably necessary to prevent fraud, security threats, violations of these Terms or other unlawful activities.</p>
                    <p>
                        <strong className="text-white">3.8.</strong> Users may request account closure or deletion of their Personal Data in accordance with the{" "}
                        <Link href="/privacy-policy" className="text-[#EF4242] hover:underline">
                            SIMR Privacy Policy
                        </Link>{" "}
                        and applicable Data Protection Legislation.
                    </p>
                </div>
            ),
        },
        {
            title: "4. TOURNAMENT RULES AND PARTICIPANT CONDUCT",
            content: (
                <div className="space-y-3">
                    <p><strong className="text-white">4.1.</strong> Participants must comply with these Terms, all applicable Event or Tournament rules, game-specific regulations, technical requirements and reasonable instructions issued by authorized competition officials.</p>
                    <div>
                        <p className="mb-2"><strong className="text-white">4.2.</strong> Participants are strictly prohibited from engaging in:</p>
                        <ul className="list-disc pl-6 space-y-1.5 text-gray-300">
                            <li>Cheating, hacking or using unauthorized software.</li>
                            <li>Exploiting game bugs, glitches or technical vulnerabilities.</li>
                            <li>Match-fixing, collusion or deliberate manipulation of competition results.</li>
                            <li>Account sharing, impersonation or unauthorized substitution of Participants.</li>
                            <li>Manipulation of lap times, telemetry, scores or leaderboard records.</li>
                            <li>Use of unauthorized hardware, modifications, scripts or automated tools.</li>
                            <li>Fraudulent registration or eligibility misrepresentation.</li>
                            <li>Any other activity that creates an unfair competitive advantage.</li>
                        </ul>
                    </div>
                    <p><strong className="text-white">4.3.</strong> Participants must maintain professional, respectful and sportsmanlike conduct during all online and offline competition activities.</p>
                    <p><strong className="text-white">4.4.</strong> Abusive, threatening, discriminatory, defamatory, harassing, hateful, obscene or otherwise unlawful conduct is prohibited.</p>
                    <p><strong className="text-white">4.5.</strong> Betting, wagering, match manipulation for financial gain or involvement in unauthorized gambling activities relating to Events or Tournaments is strictly prohibited.</p>
                    <p><strong className="text-white">4.6.</strong> Participants must comply with applicable venue rules, equipment usage instructions, safety procedures and competition schedules.</p>
                    <p><strong className="text-white">4.7.</strong> Violations may result in warnings, penalties, invalidation of results, disqualification, account suspension, forfeiture of prizes or other appropriate action, depending on the nature and severity of the violation.</p>
                    <p><strong className="text-white">4.8.</strong> Competition-specific rules may establish additional requirements, penalties, protest procedures and disciplinary measures.</p>
                </div>
            ),
        },
        {
            title: "5. SIM RACING, TIME TRIALS AND LEADERBOARDS",
            content: (
                <div className="space-y-3">
                    <p><strong className="text-white">5.1.</strong> Participants must comply with the designated racing format, track configuration, vehicle specifications, simulation settings, equipment requirements and competition rules applicable to each Event.</p>
                    <p><strong className="text-white">5.2.</strong> Lap times, race results, penalties, scores and rankings shall be recorded and evaluated in accordance with the applicable competition rules.</p>
                    <p><strong className="text-white">5.3.</strong> The Organizer reserves the right to review, verify, correct or invalidate competition results where technical errors, inaccurate submissions, rule violations or fraudulent activities are identified.</p>
                    <p><strong className="text-white">5.4.</strong> Participants acknowledge that leaderboard positions and preliminary results may change following verification, penalty assessments, official reviews or corrections.</p>
                    <p><strong className="text-white">5.5.</strong> The Organizer may publish Participant display names, gaming usernames, team names, lap times, rankings, scores and competition results in accordance with the SIMR Privacy Policy and applicable Data Protection Legislation.</p>
                    <p><strong className="text-white">5.6.</strong> Qualification for subsequent competition stages shall be determined in accordance with the published qualification criteria and verified competition results.</p>
                    <p><strong className="text-white">5.7.</strong> Technical interruptions, connectivity issues, hardware failures or software errors shall be handled in accordance with the applicable Event rules and reasonable decisions of competition officials.</p>
                    <p><strong className="text-white">5.8.</strong> Participants may raise disputes or request a review of competition results within the timeframe and through the procedure specified in the applicable Event rules.</p>
                    <p><strong className="text-white">5.9.</strong> Decisions made by authorized competition officials shall be final for internal competition administration purposes, subject to any applicable appeal procedures and statutory rights.</p>
                </div>
            ),
        },
        {
            title: "6. PARENTAL CONSENT AND MINOR PARTICIPATION",
            content: (
                <div className="space-y-3">
                    <p><strong className="text-white">6.1.</strong> SIMR may provide Events and Tournaments specifically designed for school students, junior Participants and individuals under eighteen (16) years of age.</p>
                    <p><strong className="text-white">6.2.</strong> Where required, a parent or legal guardian must review these Terms, the Privacy Policy and applicable Event rules before authorizing a minor&rsquo;s registration or participation.</p>
                    <p><strong className="text-white">6.3.</strong> The parent or legal guardian must provide accurate information and any necessary authorization through the registration or verification process designated by the Organizer.</p>
                    <p><strong className="text-white">6.4.</strong> The Organizer reserves the right to verify parental or legal guardian authorization where necessary to protect the minor and comply with applicable law.</p>
                    <p><strong className="text-white">6.5.</strong> Personal Data relating to minors shall be collected and processed in accordance with the SIMR Privacy Policy and applicable Data Protection Legislation.</p>
                    <p><strong className="text-white">6.6.</strong> Parents and legal guardians may contact the Organizer to request information regarding their child&rsquo;s registration, participation or Personal Data, subject to appropriate identity verification.</p>
                    <p><strong className="text-white">6.7.</strong> Participation by minors in photography, promotional recordings or marketing activities shall be subject to appropriate permissions and parental or legal guardian consent where required by applicable law.</p>
                    <p><strong className="text-white">6.8.</strong> Parental authorization does not waive any statutory rights or protections available to minors under applicable law.</p>
                </div>
            ),
        },
        {
            title: "7. DATA COLLECTION, PROCESSING AND PROTECTION",
            content: (
                <div className="space-y-3">
                    <p><strong className="text-white">7.1. Data Protection Compliance.</strong> Techxhub DMCC shall process Personal Data in accordance with applicable Data Protection Legislation, including UAE Federal Decree-Law No. 45 of 2021 Regarding the Protection of Personal Data and the GDPR, where applicable.</p>
                    <p><strong className="text-white">7.2. Data Collection.</strong> Personal Data may be collected when Users create accounts, register for Events, participate in competitions, submit results, communicate with the Organizer or otherwise use the Platform.</p>
                    <div>
                        <p className="mb-2"><strong className="text-white">7.3. Purpose of Processing.</strong> Personal Data may be processed for legitimate and lawful purposes, including:</p>
                        <ul className="list-disc pl-6 space-y-1.5 text-gray-300">
                            <li>User account creation and management.</li>
                            <li>Event and Tournament registration.</li>
                            <li>Identity, age and eligibility verification.</li>
                            <li>Competition administration and result management.</li>
                            <li>Leaderboard and ranking publication.</li>
                            <li>Prize distribution and payment administration.</li>
                            <li>Customer support and service communications.</li>
                            <li>Fraud prevention, anti-cheat enforcement and Platform security.</li>
                            <li>Compliance with applicable legal and regulatory obligations.</li>
                        </ul>
                    </div>
                    <p><strong className="text-white">7.4. Legal Basis.</strong> Personal Data shall be processed only where a lawful basis or applicable statutory exception permits such processing under the relevant Data Protection Legislation.</p>
                    <p><strong className="text-white">7.5. Data Sharing.</strong> Personal Data may be disclosed to authorized service providers, competition officials, event partners, payment providers and competent regulatory authorities where necessary for lawful Platform operations, competition administration or compliance with applicable law.</p>
                    <p><strong className="text-white">7.6. Data Security.</strong> The Organizer shall implement appropriate technical and organizational measures designed to protect Personal Data against unauthorized access, disclosure, alteration, loss or destruction.</p>
                    <p><strong className="text-white">7.7. Marketing and Consent.</strong> Acceptance of these Terms does not constitute blanket consent to marketing, non-essential tracking or unrelated processing of Personal Data. Separate consent shall be obtained where required by applicable Data Protection Legislation.</p>
                    <p><strong className="text-white">7.8. Data Subject Rights.</strong> Users may exercise applicable rights concerning access, correction, deletion, restriction, portability, objection and withdrawal of consent in accordance with the SIMR Privacy Policy.</p>
                    <p>
                        <strong className="text-white">7.9. Privacy Policy.</strong> Further information regarding Personal Data collection, processing, retention, international transfers, cookies and privacy rights is provided in the{" "}
                        <Link href="/privacy-policy" className="text-[#EF4242] hover:underline">
                            SIMR Privacy Policy
                        </Link>.
                    </p>
                    <p>
                        <strong className="text-white">7.10. Privacy Inquiries.</strong> Privacy-related requests may be submitted to{" "}
                        <a href="mailto:support@xesports.pro" className="text-[#EF4242] hover:underline">
                            support@xesports.pro
                        </a>.
                    </p>
                </div>
            ),
        },
        {
            title: "8. INTELLECTUAL PROPERTY RIGHTS",
            content: (
                <div className="space-y-3">
                    <p><strong className="text-white">8.1.</strong> All intellectual property rights owned by Techxhub DMCC in connection with SIMR, including Platform designs, software, branding, logos, original content, graphics, competition materials and related documentation, remain the property of Techxhub DMCC or its applicable licensors.</p>
                    <p><strong className="text-white">8.2.</strong> Third-party game titles, trademarks, logos, software and other intellectual property remain the property of their respective rights holders.</p>
                    <p><strong className="text-white">8.3.</strong> Users are granted a limited, non-exclusive, non-transferable and revocable right to access and use the Platform for its intended purposes, subject to these Terms.</p>
                    <p><strong className="text-white">8.4.</strong> Users must not reproduce, distribute, modify, commercially exploit or create derivative works from protected Platform content without prior written authorization, except where permitted by applicable law.</p>
                    <p><strong className="text-white">8.5.</strong> Users retain ownership of intellectual property rights in original content they lawfully submit to the Platform.</p>
                    <p><strong className="text-white">8.6.</strong> By submitting content to SIMR, Users grant the Organizer a non-exclusive, worldwide, royalty-free license to host, reproduce, display and use such content to the extent reasonably necessary for Platform operations, competition administration and publication of competition results.</p>
                    <p><strong className="text-white">8.7.</strong> Use of a Participant&rsquo;s name, likeness, voice, photographs, video recordings or gameplay footage for promotional or commercial purposes shall be subject to applicable laws, appropriate permissions and any separate media release or consent requirements.</p>
                    <p><strong className="text-white">8.8.</strong> Participants represent that any content they submit does not unlawfully infringe upon the intellectual property, privacy or other rights of third parties.</p>
                </div>
            ),
        },
        {
            title: "9. PRIZES, AWARDS AND PAYMENTS",
            content: (
                <div className="space-y-3">
                    <p><strong className="text-white">9.1.</strong> Prize structures, award categories, eligibility criteria, distribution methods and applicable conditions shall be communicated through the relevant Event or Tournament information.</p>
                    <p><strong className="text-white">9.2.</strong> Prizes shall be awarded based on verified competition results and compliance with applicable Event rules.</p>
                    <p><strong className="text-white">9.3.</strong> Winners may be required to provide valid identification, payment information, eligibility documentation, tax information or signed prize acceptance forms where reasonably necessary.</p>
                    <p><strong className="text-white">9.4.</strong> Failure to provide required documentation or respond to prize notifications within the communicated timeframe may result in prize forfeiture following reasonable notice.</p>
                    <p><strong className="text-white">9.5.</strong> Where a winner is a minor, prize distribution may require authorization or receipt by a parent or legal guardian in accordance with applicable law.</p>
                    <p><strong className="text-white">9.6.</strong> Prizes may be subject to applicable taxes, duties, withholding requirements or other legally required deductions. Participants are responsible for their own tax obligations except where the Organizer is legally required to collect, withhold or pay such amounts.</p>
                    <p><strong className="text-white">9.7.</strong> Prize distribution may be delayed where reasonably necessary for verification, fraud prevention, payment processing or regulatory compliance.</p>
                    <p><strong className="text-white">9.8.</strong> Prizes may not be transferred, exchanged or substituted except as permitted by the applicable Event rules or approved by the Organizer.</p>
                    <p><strong className="text-white">9.9.</strong> Where an Event requires payment of an entry fee, the applicable fees, payment conditions and refund terms shall be communicated before registration is completed.</p>
                    <p><strong className="text-white">9.10.</strong> Nothing in this section limits any mandatory consumer protection rights available under applicable law.</p>
                </div>
            ),
        },
        {
            title: "10. PLATFORM AVAILABILITY AND ACCEPTABLE USE",
            content: (
                <div className="space-y-3">
                    <p><strong className="text-white">10.1.</strong> The Organizer shall take reasonable measures to maintain the availability, functionality and security of the Platform.</p>
                    <p><strong className="text-white">10.2.</strong> The Organizer does not guarantee uninterrupted or error-free access to the Platform or its services.</p>
                    <p><strong className="text-white">10.3.</strong> Access may be temporarily restricted due to maintenance, security updates, technical difficulties, infrastructure failures or circumstances beyond the Organizer&rsquo;s reasonable control.</p>
                    <div>
                        <p className="mb-2"><strong className="text-white">10.4.</strong> Users must not:</p>
                        <ul className="list-disc pl-6 space-y-1.5 text-gray-300">
                            <li>Attempt unauthorized access to Platform systems, accounts or databases.</li>
                            <li>Introduce malicious software, harmful code or disruptive technologies.</li>
                            <li>Conduct unauthorized vulnerability testing or security attacks.</li>
                            <li>Interfere with the operation, performance or availability of the Platform.</li>
                            <li>Use unauthorized automated systems to extract, manipulate or collect Platform data.</li>
                            <li>Misuse the Personal Data of other Users or Participants.</li>
                            <li>Use the Platform for fraudulent, unlawful or unauthorized commercial purposes.</li>
                        </ul>
                    </div>
                    <p><strong className="text-white">10.5.</strong> The Organizer may implement reasonable security controls, access restrictions and monitoring measures to protect the Platform and its Users, in accordance with applicable law.</p>
                </div>
            ),
        },
        {
            title: "11. LIABILITY, SAFETY AND INDEMNIFICATION",
            content: (
                <div className="space-y-3">
                    <p><strong className="text-white">11.1. Limitation of Liability.</strong> To the maximum extent permitted by applicable law, Techxhub DMCC shall not be liable for indirect, incidental, special or consequential losses arising from the use of the Platform or participation in Events, including loss of profits, loss of data or business interruption.</p>
                    <p><strong className="text-white">11.2. Technical Limitations.</strong> The Organizer shall not be responsible for losses caused by circumstances outside its reasonable control, including internet connectivity failures, third-party software interruptions, external infrastructure failures or Participant-owned equipment malfunctions, except where liability arises under applicable law.</p>
                    <p><strong className="text-white">11.3. Participation Risks.</strong> Participants acknowledge that gaming, sim racing and physical Event participation may involve ordinary risks, including fatigue, motion sickness, physical discomfort and equipment-related risks.</p>
                    <p><strong className="text-white">11.4. Health and Safety.</strong> Participants must follow applicable health and safety instructions, operate equipment responsibly and immediately report unsafe conditions or physical discomfort to authorized Event personnel.</p>
                    <p><strong className="text-white">11.5. Equipment Responsibility.</strong> Participants may be held responsible, to the extent permitted by law, for damage caused to equipment or facilities through intentional misconduct, misuse or negligence.</p>
                    <p><strong className="text-white">11.6. Indemnification.</strong> To the extent permitted by applicable law, Participants may be responsible for reasonable losses, damages, claims and expenses directly arising from their unlawful conduct, material breach of these Terms or infringement of third-party rights.</p>
                    <p><strong className="text-white">11.7. Statutory Protections.</strong> Nothing in these Terms excludes or restricts liability for fraud, willful misconduct, death or personal injury where such liability cannot lawfully be excluded, or any other liability or statutory right that cannot be excluded or restricted under applicable law.</p>
                </div>
            ),
        },
        {
            title: "12. MODIFICATIONS, POSTPONEMENT AND CANCELLATION",
            content: (
                <div className="space-y-3">
                    <div>
                        <p className="mb-2"><strong className="text-white">12.1.</strong> The Organizer reserves the right to modify, postpone, suspend or cancel an Event or Tournament where reasonably necessary due to circumstances including:</p>
                        <ul className="list-disc pl-6 space-y-1.5 text-gray-300">
                            <li>Technical or operational difficulties.</li>
                            <li>Health and safety concerns.</li>
                            <li>Regulatory or legal requirements.</li>
                            <li>Insufficient participation.</li>
                            <li>Venue or equipment unavailability.</li>
                            <li>Security incidents.</li>
                            <li>Force majeure events or circumstances beyond reasonable control.</li>
                        </ul>
                    </div>
                    <p><strong className="text-white">12.2.</strong> Reasonable efforts shall be made to communicate material changes to affected Participants through official communication channels.</p>
                    <p><strong className="text-white">12.3.</strong> Where an Event is cancelled, any applicable entry fee refunds shall be handled in accordance with the communicated refund conditions and applicable consumer protection laws.</p>
                    <p><strong className="text-white">12.4.</strong> The Organizer may update these Terms periodically to reflect changes in Platform functionality, operational practices or legal requirements.</p>
                    <p><strong className="text-white">12.5.</strong> Updated Terms shall be published on the Platform with a revised effective or last updated date.</p>
                    <p><strong className="text-white">12.6.</strong> Where material changes affect existing contractual rights or obligations, the Organizer shall provide appropriate notice and obtain renewed acceptance where required by applicable law.</p>
                    <p><strong className="text-white">12.7.</strong> Changes to these Terms shall not be treated as consent to new or unrelated processing of Personal Data.</p>
                </div>
            ),
        },
        {
            title: "13. ACCOUNT SUSPENSION AND TERMINATION",
            content: (
                <div className="space-y-3">
                    <div>
                        <p className="mb-2"><strong className="text-white">13.1.</strong> The Organizer may restrict, suspend or terminate a User&rsquo;s access to the Platform or participation in an Event where reasonably necessary due to:</p>
                        <ul className="list-disc pl-6 space-y-1.5 text-gray-300">
                            <li>Material or repeated violations of these Terms.</li>
                            <li>Fraudulent or unlawful activities.</li>
                            <li>Cheating or competition manipulation.</li>
                            <li>Security threats or unauthorized access.</li>
                            <li>Harassment or serious misconduct.</li>
                            <li>Failure to satisfy applicable eligibility requirements.</li>
                            <li>Compliance with legal or regulatory obligations.</li>
                        </ul>
                    </div>
                    <p><strong className="text-white">13.2.</strong> Where appropriate and reasonably practicable, the Organizer shall notify the affected User of the reason for suspension or termination.</p>
                    <p><strong className="text-white">13.3.</strong> Users may request a review of an account restriction, suspension or termination through the designated support channels.</p>
                    <p><strong className="text-white">13.4.</strong> Account termination does not automatically require deletion of all Personal Data where continued retention is necessary and lawful, as described in the SIMR Privacy Policy.</p>
                    <p><strong className="text-white">13.5.</strong> Provisions relating to intellectual property, confidentiality, liability, dispute resolution and other obligations intended to survive termination shall remain effective to the extent permitted by applicable law.</p>
                </div>
            ),
        },
        {
            title: "14. THIRD-PARTY SERVICES AND EXTERNAL LINKS",
            content: (
                <div className="space-y-3">
                    <p><strong className="text-white">14.1.</strong> SIMR may integrate or provide access to third-party services, including gaming software, authentication services, payment systems and communication technologies.</p>
                    <p><strong className="text-white">14.2.</strong> Such services may be subject to separate terms, conditions, licenses and privacy policies issued by their respective providers.</p>
                    <p><strong className="text-white">14.3.</strong> Users are responsible for complying with applicable third-party software licenses, game publisher rules and service requirements.</p>
                    <p><strong className="text-white">14.4.</strong> The Organizer does not control the independent operation, availability or content of external websites and services.</p>
                    <p><strong className="text-white">14.5.</strong> Nothing in this section excludes the Organizer&rsquo;s responsibilities regarding third-party service providers acting on its behalf under applicable law.</p>
                </div>
            ),
        },
        {
            title: "15. CONFIDENTIALITY",
            content: (
                <div className="space-y-3">
                    <p><strong className="text-white">15.1.</strong> Participants must maintain the confidentiality of non-public information expressly identified as confidential or reasonably understood to be confidential, including restricted competition materials, technical information, access credentials and proprietary business information.</p>
                    <p><strong className="text-white">15.2.</strong> Confidential information must not be disclosed, reproduced or used for unauthorized purposes without prior written permission from the Organizer.</p>
                    <div>
                        <p className="mb-2"><strong className="text-white">15.3.</strong> Confidentiality obligations do not apply to information that:</p>
                        <ul className="list-disc pl-6 space-y-1.5 text-gray-300">
                            <li>Is lawfully available to the public.</li>
                            <li>Was lawfully known to the recipient before disclosure.</li>
                            <li>Is independently developed without using confidential information.</li>
                            <li>Must be disclosed under applicable law or a binding regulatory requirement.</li>
                        </ul>
                    </div>
                    <p><strong className="text-white">15.4.</strong> Nothing in these Terms prevents a User from reporting unlawful conduct, exercising statutory rights or communicating with competent regulatory authorities.</p>
                    <p><strong className="text-white">15.5.</strong> Confidentiality obligations shall survive completion or termination of participation for a period of two (2) years, or longer where required by applicable law or separate confidentiality obligations.</p>
                </div>
            ),
        },
        {
            title: "16. REGULATORY AND LEGAL COMPLIANCE",
            content: (
                <div className="space-y-3">
                    <p><strong className="text-white">16.1.</strong> The Platform and its Events shall be operated in accordance with applicable laws and regulations of the United Arab Emirates and applicable regulations within Dubai Multi Commodities Centre.</p>
                    <p><strong className="text-white">16.2.</strong> SIMR Events are intended to be skill-based sim racing competitions.</p>
                    <p><strong className="text-white">16.3.</strong> The Organizer does not authorize betting, wagering, unlawful gambling or other prohibited financial activities through the Platform.</p>
                    <p><strong className="text-white">16.4.</strong> Where an Event or activity is subject to specific regulatory approvals, licensing requirements or other legal obligations, the Organizer shall comply with such requirements before conducting the regulated activity.</p>
                    <p><strong className="text-white">16.5.</strong> Users and Participants must comply with applicable laws, including relevant anti-fraud, anti-money laundering, counter-terrorism financing and sanctions requirements where applicable.</p>
                    <p><strong className="text-white">16.6.</strong> The Organizer reserves the right to undertake legally required verification procedures and disclose information to competent authorities where required or otherwise lawfully permitted.</p>
                </div>
            ),
        },
        {
            title: "17. GOVERNING LAW AND DISPUTE RESOLUTION",
            content: (
                <div className="space-y-3">
                    <p><strong className="text-white">17.1. Governing Law.</strong> These Terms shall be governed by and construed in accordance with the applicable laws of the United Arab Emirates and applicable regulations within Dubai Multi Commodities Centre.</p>
                    <p><strong className="text-white">17.2. Amicable Resolution.</strong> Users and Participants are encouraged to first contact the Organizer through its designated support channels to seek an amicable resolution of any dispute, complaint or claim arising from the Platform or an Event.</p>
                    <p><strong className="text-white">17.3. Arbitration.</strong> Where legally permissible and subject to a valid and enforceable arbitration agreement, disputes that cannot be resolved amicably may be referred to arbitration in accordance with the applicable arbitration rules of the Dubai International Arbitration Centre (DIAC).</p>
                    <p><strong className="text-white">17.4. Arbitration Seat and Language.</strong> Where DIAC arbitration applies, the seat of arbitration shall be Dubai, United Arab Emirates, excluding the Dubai International Financial Centre, unless otherwise agreed, and proceedings shall be conducted in the English language.</p>
                    <p><strong className="text-white">17.5. Jurisdiction.</strong> Where arbitration is not applicable or enforceable, disputes shall be submitted to the competent courts of Dubai, United Arab Emirates, subject to any mandatory jurisdictional requirements.</p>
                    <p><strong className="text-white">17.6. Statutory Rights.</strong> Nothing in this section shall restrict any mandatory consumer protection rights, data protection rights, regulatory complaint mechanisms or other legal remedies available under applicable law.</p>
                </div>
            ),
        },
        {
            title: "18. FORCE MAJEURE",
            content: (
                <div className="space-y-3">
                    <p><strong className="text-white">18.1.</strong> The Organizer shall not be responsible for failure or delay in performing its obligations to the extent caused by circumstances beyond its reasonable control, including natural disasters, government restrictions, public emergencies, infrastructure failures, widespread network disruptions or other force majeure events.</p>
                    <p><strong className="text-white">18.2.</strong> The Organizer shall take reasonable steps to minimize disruption and resume affected services or activities where reasonably practicable.</p>
                    <p><strong className="text-white">18.3.</strong> Any applicable refund obligations and mandatory statutory rights shall remain subject to applicable law.</p>
                </div>
            ),
        },
        {
            title: "19. NOTICES AND COMMUNICATIONS",
            content: (
                <div className="space-y-3">
                    <p><strong className="text-white">19.1.</strong> Official notices, Event announcements, registration confirmations, competition updates and other service-related communications may be provided through the Platform, email, account notifications or other designated communication channels.</p>
                    <p><strong className="text-white">19.2.</strong> Users are responsible for maintaining accurate contact information and reviewing relevant official Event communications.</p>
                    <p><strong className="text-white">19.3.</strong> Service-related communications necessary for account management, registration or competition participation are distinct from promotional or marketing communications.</p>
                    <p><strong className="text-white">19.4.</strong> Marketing communications shall be subject to applicable consent requirements and the SIMR Privacy Policy.</p>
                    <p><strong className="text-white">19.5.</strong> For inquiries, complaints or concerns regarding these Terms, Users may contact:</p>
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
                            <strong className="text-white">General Support:</strong>{" "}
                            <a href="mailto:support@xesports.com" className="text-[#EF4242] hover:underline">
                                support@xesports.com
                            </a>
                        </p>
                    </div>
                </div>
            ),
        },
        {
            title: "20. GENERAL PROVISIONS",
            content: (
                <div className="space-y-3">
                    <p><strong className="text-white">20.1. Severability.</strong> If any provision of these Terms is determined to be invalid, unlawful or unenforceable, the remaining provisions shall continue in full force and effect to the maximum extent permitted by applicable law.</p>
                    <p><strong className="text-white">20.2. Waiver.</strong> Failure by the Organizer to enforce any provision of these Terms shall not constitute a waiver of its right to enforce that provision or any other provision subsequently.</p>
                    <p><strong className="text-white">20.3. Entire Agreement.</strong> These Terms, together with applicable Event rules and any supplementary agreements expressly accepted by the User, constitute the agreement between the User and the Organizer regarding the use of the Platform and participation in its Events.</p>
                    <p><strong className="text-white">20.4. Supplementary Rules.</strong> Individual Events may be subject to additional rules governing eligibility, competition formats, qualification criteria, scoring, penalties and prize distribution. Such rules shall apply to the relevant Event, subject to applicable law.</p>
                    <p><strong className="text-white">20.5. Order of Precedence.</strong> Where a conflict exists between these Terms and supplementary Event rules, the Event rules shall prevail in relation to competition-specific matters, provided that they do not override mandatory legal requirements or applicable data protection rights.</p>
                    <p><strong className="text-white">20.6. Assignment.</strong> Users may not transfer or assign their accounts, participation rights or contractual obligations without prior written authorization from the Organizer, except where permitted by applicable law.</p>
                    <p><strong className="text-white">20.7. Relationship of Parties.</strong> Nothing in these Terms shall be construed as creating an employment, agency, partnership, joint venture or other similar relationship between the User and the Organizer.</p>
                    <p><strong className="text-white">20.8. No Third-Party Rights.</strong> Except where expressly provided or required by applicable law, these Terms do not confer contractual rights upon persons who are not parties to the agreement.</p>
                    <p><strong className="text-white">20.9. Language.</strong> These Terms are published in English. Where translations are provided, the English version shall prevail in the event of inconsistency, except where applicable law requires otherwise.</p>
                    <p><strong className="text-white">20.10. Acceptance.</strong> By accepting these Terms, Users confirm that they have read, understood and agreed to the applicable conditions governing their use of SIMR and participation in its Events.</p>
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
                        Terms and Conditions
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
