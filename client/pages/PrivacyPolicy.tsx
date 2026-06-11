import Layout from "@/components/Layout";

export default function PrivacyPolicy() {
  return (
    <Layout>
      <div className="relative overflow-hidden" style={{ backgroundColor: "#170020" }}>
        <div className="relative w-full h-[200px] md:h-[260px] lg:h-[320px]">
          <img
            src="https://api.builder.io/api/v1/image/assets/TEMP/87e514e41e5c0efd936f2fe2b2199b9381bbd76f?width=2880"
            alt="Privacy banner"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 flex items-end pb-10 md:pb-14">
            <div className="w-full max-w-screen-xl mx-auto px-5 md:px-10 lg:px-20">
              <div className="grid grid-cols-1 md:grid-cols-2 items-center">
                <div>
                  <h1 className="font-poppins font-bold text-white text-4xl md:text-5xl leading-tight text-left">
                    Privacy Policy
                  </h1>
                </div>
                <div />
              </div>
            </div>
          </div>
        </div>

        <div className="terms-content relative max-w-screen-xl mx-auto px-5 md:px-10 lg:px-20 py-10 md:py-14">
          <h2 className="font-poppins font-bold text-white text-3xl md:text-[42px] leading-tight mb-4">
            Privacy Policy
          </h2>

          <Section heading="Effective Date: 07 June 2026" headingWeight="semibold" headingSize="text-xl md:text-2xl" />

          <Section heading="Introduction">
            <p>
              Welcome to SBC Games. We are committed to protecting the privacy and security of our users, visitors, students, clients, and partners. This Privacy Policy explains how SBC Games collects, uses, stores, and safeguards information when you visit our website, access our games, interact with our content, or communicate with us.
            </p>
            <p>By using our website or services, you agree to the practices described in this Privacy Policy.</p>
          </Section>

          <Section heading="About SBC Games">
            <p>
              SBC Games is a creative game development and digital innovation platform focused on designing, developing, publishing, and showcasing games, interactive experiences, educational gaming projects, digital artwork, videos, animations, and related creative content.
            </p>
          </Section>

          <Section heading="Information We Collect">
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
          </Section>

          <Section heading="How We Use Your Information">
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
          </Section>

          <Section heading="Cookies and Tracking Technologies">
            <p>
              SBC Games may use cookies and similar technologies to remember user preferences, analyze website traffic, improve website performance, and enhance user experience.
            </p>
            <p>Users may disable cookies through their browser settings; however, some website features may not function properly.</p>
          </Section>

          <Section heading="Third-Party Services">
            <p>
              Our website may contain third-party integrations, including embedded videos, social media content, analytics services, cloud hosting platforms, and portfolio and project showcase platforms.
            </p>
            <p>
              These third-party providers may collect information according to their own privacy policies. SBC Games is not responsible for the privacy practices of external websites or services.
            </p>
          </Section>

          <Section heading="Data Security">
            <p>
              We implement reasonable administrative, technical, and organizational measures to protect personal information from unauthorized access, disclosure, alteration, loss, and misuse.
            </p>
            <p>While we strive to protect your information, no online platform can guarantee complete security.</p>
          </Section>

          <Section heading="Children's Privacy">
            <p>
              SBC Games does not knowingly collect personal information from children under the age required by applicable laws without parental or guardian consent. If such information is identified, we will take appropriate steps to remove it.
            </p>
          </Section>

          <Section heading="Intellectual Property and Content Usage">
            <p>
              All games, artwork, designs, graphics, videos, animations, code samples, educational materials, and other content displayed on this website are the intellectual property of SBC Games unless otherwise stated.
            </p>
            <p>Users may not reproduce, distribute, modify, or commercially use any content without prior written permission.</p>
          </Section>

          <Section heading="Links to External Websites">
            <p>
              Our website may contain links to third-party websites. SBC Games is not responsible for the privacy practices, content, or security of external websites. Users are encouraged to review the privacy policies of those websites separately.
            </p>
          </Section>

          <Section heading="Changes to This Privacy Policy">
            <p>
              SBC Games reserves the right to update or modify this Privacy Policy at any time. Any changes will be posted on this page along with the revised effective date.
            </p>
            <p>Continued use of the website after updates constitutes acceptance of the revised Privacy Policy.</p>
          </Section>

          <Section heading="Contact Information">
            <p>
              If you have any questions, concerns, or requests regarding this Privacy Policy or the handling of your personal information, please contact:
            </p>
            <p>
              SBC Games Email: <a href="mailto:smartbraincreations@gmail.com" className="underline hover:opacity-80">smartbraincreations@gmail.com</a>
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
      <h3 className={`font-poppins font-${headingWeight} text-white ${headingSize} mb-3`}>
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
