import Layout from "@/components/Layout";

export default function TermsOfUse() {
  return (
    <Layout>
      <div className="relative overflow-hidden" style={{ backgroundColor: "#170020" }}>
        {/* Hero banner */}
        <div className="relative w-full h-[280px] md:h-[360px] lg:h-[450px]">
          <img
            src="https://api.builder.io/api/v1/image/assets/TEMP/87e514e41e5c0efd936f2fe2b2199b9381bbd76f?width=2880"
            alt="Hero banner"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 flex items-end pb-10 md:pb-14">
            <div className="w-full max-w-screen-xl mx-auto px-5 md:px-10 lg:px-20">
              <div className="grid grid-cols-1 md:grid-cols-2 items-center">
                <div>
                  <h1 className="font-poppins font-bold text-white text-4xl md:text-5xl lg:text-[56px] leading-tight text-left">
                    Terms of use
                  </h1>
                </div>
                <div />
              </div>
            </div>
          </div>
        </div>

        {/* Glow effects */}
        <div
          className="absolute pointer-events-none"
          style={{
            width: 'clamp(140px, 20vw, 389px)',
            height: 'clamp(140px, 20vw, 389px)',
            borderRadius: "50%",
            background: "rgba(161,115,178,0.57)",
            filter: "blur(120px)",
            right: 0,
            top: "450px",
            transform: "translateX(30%)",
          }}
        />
        <div
          className="absolute pointer-events-none"
          style={{
            width: 'clamp(140px, 20vw, 389px)',
            height: 'clamp(140px, 20vw, 389px)',
            borderRadius: "50%",
            background: "rgba(161,115,178,0.25)",
            filter: "blur(120px)",
            left: "35%",
            top: "1388px",
          }}
        />
        <div
          className="absolute pointer-events-none"
          style={{
            width: 'clamp(140px, 20vw, 389px)',
            height: 'clamp(140px, 20vw, 389px)',
            borderRadius: "50%",
            background: "rgba(161,115,178,0.57)",
            filter: "blur(120px)",
            left: 0,
            top: "2741px",
            transform: "translateX(-30%)",
          }}
        />

        {/* Content */}
        <div className="terms-content relative max-w-screen-xl mx-auto px-5 md:px-10 lg:px-20 py-10 md:py-14">
          <h2 className="font-poppins font-bold text-white text-3xl md:text-[42px] leading-tight mb-4">
            Terms of Use
          </h2>

          <Section heading="Effective Date: 07 June 2026" headingWeight="semibold" headingSize="text-xl md:text-2xl" />

          <Section heading="1. Acceptance of Terms">
            <p>
              Welcome to SBC Games.
            </p>
            <p>
              By accessing, browsing, or using this website, you acknowledge that you have read, understood, and agreed to be bound by these Terms of Use. If you do not agree with any part of these terms, you should discontinue use of this website immediately.
            </p>
            <p>
              These Terms apply to all visitors, users, students, clients, collaborators, and any other individuals accessing the website.
            </p>
          </Section>

          <Section heading="2. Purpose of the Website">
            <p>The SBC Games website serves as a platform to:</p>
            <ul>
              <li>Showcase game development projects</li>
              <li>Display digital artwork and creative assets</li>
              <li>Present animations, videos, and interactive media</li>
              <li>Share educational gaming initiatives</li>
              <li>Demonstrate technical and creative capabilities</li>
              <li>Provide information about services, internships, training programs, and collaborations</li>
            </ul>
            <p>All content is provided for informational, educational, promotional, and portfolio purposes.</p>
          </Section>

          <Section heading="3. Intellectual Property Rights">
            <p>Unless otherwise stated, all content available on this website, including but not limited to:</p>
            <ul>
              <li>Games and game prototypes</li>
              <li>Source code samples</li>
              <li>Artwork and illustrations</li>
              <li>Graphics and visual assets</li>
              <li>Logos and branding materials</li>
              <li>Videos and animations</li>
              <li>UI/UX designs</li>
              <li>Documents and written content</li>
              <li>Educational materials</li>
            </ul>
            <p>
              are the intellectual property of SBC Games or their respective owners and are protected by applicable copyright, trademark, and intellectual property laws.
            </p>
            <p>
              Projects developed for clients, employers, educational institutions, or third parties remain the property of those entities unless explicitly stated otherwise.
            </p>
          </Section>

          <Section heading="4. Permitted Use">
            <p>Users may:</p>
            <ul>
              <li>Browse website content for personal and non-commercial purposes</li>
              <li>View portfolio projects and demonstrations</li>
              <li>Contact SBC Games regarding services, partnerships, internships, or inquiries</li>
              <li>Share website links through legitimate channels</li>
            </ul>
            <p>Any use beyond these permitted purposes requires prior written authorization.</p>
          </Section>

          <Section heading="5. Prohibited Activities">
            <p>Users agree not to:</p>
            <ul>
              <li>Copy, reproduce, distribute, or republish website content without permission</li>
              <li>Modify, reverse engineer, or decompile any downloadable game or software</li>
              <li>Use website materials for commercial purposes without authorization</li>
              <li>Remove copyright notices or ownership markings</li>
              <li>Upload malicious software, viruses, or harmful code</li>
              <li>Attempt unauthorized access to website systems, databases, or servers</li>
              <li>Use automated tools to scrape or extract website content</li>
            </ul>
            <p>Violation of these restrictions may result in legal action where applicable.</p>
          </Section>

          <Section heading="6. User Submissions">
            <p>
              Any information, feedback, project inquiries, resumes, portfolios, applications, or communications submitted through the website remain the responsibility of the user.
            </p>
            <p>By submitting content, users confirm that:</p>
            <ul>
              <li>The information provided is accurate and lawful.</li>
              <li>They possess the necessary rights to share submitted materials.</li>
              <li>Submitted content does not infringe upon the rights of any third party.</li>
            </ul>
          </Section>

          <Section heading="7. Third-Party Links and Services">
            <p>
              The website may include links to third-party websites, platforms, videos, social media pages, cloud services, or external resources.
            </p>
            <p>
              SBC Games does not control or endorse the content, policies, or practices of third-party websites and shall not be responsible for any damages or issues arising from their use.
            </p>
            <p>Users access such third-party services at their own risk.</p>
          </Section>

          <Section heading='8. Disclaimer of Warranties'>
            <p>
              All content, information, software demonstrations, games, educational materials, and portfolio projects on this website are provided on an "as-is" and "as-available" basis.
            </p>
            <p>SBC Games makes no warranties, express or implied, regarding:</p>
            <ul>
              <li>Accuracy of information</li>
              <li>Availability of services</li>
              <li>Performance of downloadable content</li>
              <li>Compatibility with user devices</li>
              <li>Continuous or error-free operation</li>
            </ul>
            <p>Users assume full responsibility for their use of the website and its content.</p>
          </Section>

          <Section heading="9. Limitation of Liability">
            <p>
              To the maximum extent permitted by law, SBC Games, its owners, employees, partners, affiliates, and contributors shall not be liable for:
            </p>
            <ul>
              <li>Direct or indirect damages</li>
              <li>Loss of data</li>
              <li>Loss of business opportunities</li>
              <li>Service interruptions</li>
              <li>Software malfunctions</li>
              <li>Security breaches caused by third-party systems</li>
              <li>Any damages resulting from reliance on website content</li>
            </ul>
            <p>Use of this website is entirely at the user's own risk.</p>
          </Section>

          <Section heading="10. Educational and Demonstration Projects">
            <p>
              Certain games, prototypes, student projects, experiments, research initiatives, and demonstrations displayed on the website may be incomplete, under development, or intended solely for educational purposes.
            </p>
            <p>
              Such projects may not represent final commercial products and may change or be removed without notice.
            </p>
          </Section>

          <Section heading="11. Privacy">
            <p className="font-semibold">Effective Date: 07 June 2026</p>

            <p>
              Welcome to SBC Games. We are committed to protecting the privacy and security of our users, visitors, students, clients, and partners. This section explains how SBC Games collects, uses, stores, and safeguards information when you visit our website, access our games, interact with our content, or communicate with us.
            </p>
            <p>By using our website or services, you agree to the practices described in this Privacy Policy.</p>

            <p className="font-semibold mt-3">About SBC Games</p>
            <p>
              SBC Games is a creative game development and digital innovation platform focused on designing, developing, publishing, and showcasing games, interactive experiences, educational gaming projects, digital artwork, videos, animations, and related creative content.
            </p>

            <p className="font-semibold mt-3">Information We Collect</p>
            <p className="font-semibold">1. Information You Voluntarily Provide</p>
            <p>
              We may collect personal information that you voluntarily submit through contact forms, career or internship applications, student registration forms, project inquiries, business partnership requests, newsletter subscriptions, or email communications.
            </p>
            <ul>
              <li>Full Name</li>
              <li>Email Address</li>
              <li>Phone Number</li>
              <li>Organization/Institution Name</li>
              <li>Portfolio or Resume Information</li>
              <li>Any other information you choose to provide</li>
            </ul>

            <p className="font-semibold mt-3">2. Automatically Collected Information</p>
            <p>When you visit our website, certain technical information may be collected automatically, including:</p>
            <ul>
              <li>IP Address</li>
              <li>Browser Type and Version</li>
              <li>Device Information</li>
              <li>Operating System</li>
              <li>Referring Website</li>
              <li>Pages Visited</li>
              <li>Date and Time of Visit</li>
              <li>Website Usage Statistics</li>
            </ul>

            <p className="font-semibold mt-3">3. Game and Interactive Content Data</p>
            <p>
              When users interact with games, demos, prototypes, or downloadable content published by SBC Games, we may collect gameplay statistics, session duration, device compatibility information, error reports and crash logs, and user preferences and settings.
            </p>
            <p>This data is used solely to improve game quality, functionality, and user experience.</p>

            <p className="font-semibold mt-3">How We Use Your Information</p>
            <p>We use collected information to:</p>
            <ul>
              <li>Respond to inquiries and support requests</li>
              <li>Communicate regarding projects, collaborations, internships, and services</li>
              <li>Improve website functionality and user experience</li>
              <li>Analyze website traffic and performance</li>
              <li>Enhance game performance and stability</li>
              <li>Send updates, announcements, or newsletters (where consent has been provided)</li>
              <li>Maintain website security and prevent misuse</li>
            </ul>

            <p className="font-semibold mt-3">Cookies and Tracking Technologies</p>
            <p>
              SBC Games may use cookies and similar technologies to remember user preferences, analyze website traffic, improve website performance, and enhance user experience.
            </p>
            <p>Users may disable cookies through their browser settings; however, some website features may not function properly.</p>

            <p className="font-semibold mt-3">Third-Party Services</p>
            <p>
              Our website may contain third-party integrations, including embedded videos, social media content, analytics services, cloud hosting platforms, and portfolio and project showcase platforms.
            </p>
            <p>
              These third-party providers may collect information according to their own privacy policies. SBC Games is not responsible for the privacy practices of external websites or services.
            </p>

            <p className="font-semibold mt-3">Data Security</p>
            <p>
              We implement reasonable administrative, technical, and organizational measures to protect personal information from unauthorized access, disclosure, alteration, loss, and misuse.
            </p>
            <p>While we strive to protect your information, no online platform can guarantee complete security.</p>

            <p className="font-semibold mt-3">Children's Privacy</p>
            <p>
              SBC Games does not knowingly collect personal information from children under the age required by applicable laws without parental or guardian consent. If such information is identified, we will take appropriate steps to remove it.
            </p>

            <p className="font-semibold mt-3">Intellectual Property and Content Usage</p>
            <p>
              All games, artwork, designs, graphics, videos, animations, code samples, educational materials, and other content displayed on this website are the intellectual property of SBC Games unless otherwise stated.
            </p>
            <p>Users may not reproduce, distribute, modify, or commercially use any content without prior written permission.</p>

            <p className="font-semibold mt-3">Links to External Websites</p>
            <p>
              Our website may contain links to third-party websites. SBC Games is not responsible for the privacy practices, content, or security of external websites. Users are encouraged to review the privacy policies of those websites separately.
            </p>

            <p className="font-semibold mt-3">Changes to This Privacy Policy</p>
            <p>
              SBC Games reserves the right to update or modify this Privacy Policy at any time. Any changes will be posted on this page along with the revised effective date.
            </p>
            <p>Continued use of the website after updates constitutes acceptance of the revised Privacy Policy.</p>

            <p className="font-semibold mt-3">Contact Information</p>
            <p>
              If you have any questions, concerns, or requests regarding this Privacy Policy or the handling of your personal information, please contact:
            </p>
            <p>
              SBC Games Email: <a href="mailto:smartbraincreations@gmail.com" className="underline hover:opacity-80">smartbraincreations@gmail.com</a>
            </p>
          </Section>

          <Section heading="12. Changes to Terms">
            <p>
              SBC Games reserves the right to modify, update, or replace these Terms of Use at any time without prior notice.
            </p>
            <p>
              Changes become effective immediately upon publication on this website. Continued use of the website after changes are posted constitutes acceptance of the revised Terms.
            </p>
          </Section>

          <Section heading="13. Governing Law">
            <p>
              These Terms of Use shall be governed and interpreted in accordance with the laws of India.
            </p>
            <p>
              Any disputes arising from the use of this website shall be subject to the jurisdiction of the competent courts located in Karnataka, India.
            </p>
          </Section>

          <Section heading="14. Contact Information">
            <p>
              For questions regarding these Terms of Use, permissions, intellectual property concerns, or legal inquiries, please contact:
            </p>
            <p>
              SBC Games Email:{" "}
              <a
                href="mailto:smartbraincreations@gmail.com"
                className="underline hover:opacity-80"
              >
                smartbraincreations@gmail.com
              </a>
            </p>
            <p className="mt-4 font-semibold">
              By using this website, you acknowledge and agree to these Terms of Use.
            </p>
          </Section>
        </div>
      </div>
    </Layout>
  );
}

interface SectionProps {
  heading: string;
  headingWeight?: string;
  headingSize?: string;
  children?: React.ReactNode;
}

function Section({
  heading,
  headingWeight = "semibold",
  headingSize = "text-xl md:text-2xl",
  children,
}: SectionProps) {
  return (
    <div className="mb-6">
      <h3
        className={`font-poppins font-${headingWeight} text-white ${headingSize} mb-3`}
      >
        {heading}
      </h3>
      {children && (
        <div className="font-poppins font-normal text-white text-sm md:text-base space-y-3 leading-relaxed">
          {children}
        </div>
      )}
    </div>
  );
}
