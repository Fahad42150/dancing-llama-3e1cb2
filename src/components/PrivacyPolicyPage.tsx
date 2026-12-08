import { useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const sections = [
  {
    title: '1. Who We Are',
    content: <>This Privacy Policy applies to FJX Studio ("FJX Studio," "we," "us," or "our") and our website at <a className="text-parrot-700 underline underline-offset-4" href="https://www.fjxstudio.com/">www.fjxstudio.com</a> (the "Website"). For privacy questions or requests, contact <a className="text-parrot-700 underline underline-offset-4" href="mailto:sales@fjxstudio.com">sales@fjxstudio.com</a>.</>,
  },
  {
    title: '2. Personal Information We Collect',
    content: <>Depending on how you use the Website, we may collect information you choose to provide, such as your name, email address, phone number, company name, project details, messages, and information included in an inquiry or review. Please do not send sensitive personal information through general contact channels. We may also collect technical and usage information automatically, including IP address, approximate location derived from IP, browser and device type, operating system, pages viewed, referring pages, timestamps, and interactions with the Website.</>,
  },
  {
    title: '3. How We Use Information',
    content: <>We use information as reasonably necessary to respond to inquiries, communicate about projects and services, operate and maintain the Website, provide requested services, understand Website performance, improve content and user experience, protect the Website against spam, fraud and security incidents, and meet legal obligations. Where consent is required, we rely on consent for the relevant processing.</>,
  },
  {
    title: '4. Cookies, Analytics and Similar Technologies',
    content: <>The Website and third-party services may use cookies, tags, pixels, local storage, or similar technologies. These technologies may support core functionality, remember preferences, measure traffic and performance, protect services, or support chat and marketing features. Our current website code includes Google Tag Manager (container GTM-PCWRXFMS), Vercel Analytics, and a Tawk.to live-chat integration. Google Tag Manager can load additional third-party tags depending on how the container is configured; we cannot identify every tag or cookie solely from the website source code. The specific technologies used may change. Necessary storage is always enabled. Vercel Analytics is enabled only when analytics consent is given. Tawk.to is enabled only when marketing consent is given. Google Tag Manager is enabled only when both analytics and marketing permissions are given because its container may load multiple categories of tags. You can accept, reject, or customise optional technologies when the banner appears. To reopen or change your choices later, use <a id="fjx-open-cookie-preferences" href="#cookie-settings" className="text-parrot-700 underline underline-offset-4">Cookie Settings</a> on this Privacy Policy page. Consent choices are versioned and stored for up to 180 days; when this policy's consent version changes or the 180-day period expires, visitors are asked to review their choices again. You can also manage or delete cookies through your browser settings. Blocking cookies may affect some Website features.</>,
  },
  {
    title: '5. Third-Party Service Providers',
    content: <>We use or may use service providers to host, secure, analyze, support, and operate the Website and our business. Website code currently references Vercel services, Google Tag Manager, Tawk.to live chat, and Supabase for the reviews feature and for recording cookie-consent choices. When a visitor submits or changes a consent choice, a pseudonymous browser identifier, the selected cookie categories, consent version, page path, and choice timestamp are sent to Supabase. Third-party providers may receive technical information such as IP address, device/browser details, and information needed to provide their features. Their processing is subject to their own terms and privacy notices. We do not control independent third-party services.</>,
  },
  {
    title: '6. When We Share Information',
    content: <>We may disclose information to service providers acting on our behalf; where necessary to provide a service you request; to comply with law, legal process, or a valid government request; to protect the rights, safety, and security of FJX Studio, our users, or others; or in connection with a business reorganization, transfer, or sale. We do not state that we sell personal information. If our practices change in a way that triggers additional notice or opt-out obligations, we will update this Policy and provide legally required choices.</>,
  },
  {
    title: '7. Data Retention',
    content: <>We retain personal information for no longer than reasonably necessary for the purposes described in this Policy, including responding to requests, maintaining business and project records, resolving disputes, enforcing agreements, and meeting legal requirements. The appropriate period depends on the nature of the information and the purpose for which it was collected.</>,
  },
  {
    title: '8. Data Security',
    content: <>We use reasonable administrative, technical, and organizational safeguards designed to protect personal information. No website, transmission, or storage system can be guaranteed to be completely secure. You should avoid sending confidential or sensitive information through public or general-purpose Website forms and email.</>,
  },
  {
    title: '9. Your Privacy Choices and Rights',
    content: <>Depending on where you live and the law that applies, you may have rights to request access to, correction of, or deletion of personal information; obtain information about certain collection, use, or disclosure practices; withdraw consent where processing is based on consent; object to or restrict certain processing; or opt out of targeted advertising, certain profiling, or sale/sharing where applicable. You may also control cookies through browser settings. To make a privacy request, email <a className="text-parrot-700 underline underline-offset-4" href="mailto:sales@fjxstudio.com?subject=Privacy%20Request">sales@fjxstudio.com</a> with the subject "Privacy Request." We may need to verify your identity and may be unable to fulfill a request where an exception under applicable law applies. You will not be discriminated against for exercising applicable privacy rights.</>,
  },
  {
    title: '10. Additional Information for U.S. Residents',
    content: <>Certain U.S. state privacy laws provide residents with rights concerning personal information, which may include rights to know/access, correct, delete, obtain a portable copy, and opt out of certain processing such as targeted advertising, sale, or profiling that produces legal or similarly significant effects. The availability and scope of these rights depend on the applicable state law and its exceptions. We do not knowingly sell personal information for monetary consideration. If you believe a state privacy law applies to you, you can submit a request using the contact details in this Policy. If we deny a request where applicable law provides an appeal right, you may reply to our decision email with "Privacy Request Appeal" in the subject line.</>,
  },
  {
    title: '11. Additional Information for Canadian Residents',
    content: <>Canadian privacy laws, including applicable federal and provincial laws, may provide rights to access and request correction of personal information and may require meaningful consent for certain collection, use, or disclosure. You may contact us with questions or requests. If you are not satisfied with our response, you may have the right to contact the privacy regulator with jurisdiction over your matter.</>,
  },
  {
    title: '12. International Processing',
    content: <>FJX Studio serves customers in the United States and Canada. Information may be processed in countries where we or our service providers operate, and those countries may have privacy laws different from those where you live. Where required, we take appropriate steps for cross-border processing and transfers.</>,
  },
  {
    title: "13. Children's Privacy",
    content: <>The Website is not directed to children under 13, and we do not knowingly collect personal information from children under 13. If you believe a child has provided personal information to us, contact us so we can review and take appropriate action.</>,
  },
  {
    title: '14. External Links',
    content: <>The Website may link to third-party websites and platforms. Their privacy practices are governed by their own policies, and we are not responsible for their content, security, or practices. Please review their privacy notices before providing information.</>,
  },
  {
    title: '15. Changes to This Policy',
    content: <>We may update this Policy to reflect changes in our Website, services, providers, or legal requirements. The revised version will be posted on this page with an updated effective date. Please review it periodically.</>,
  },
  {
    title: '16. Contact Us',
    content: <>For questions, concerns, or privacy requests, contact:<br />FJX Studio<br /><a className="text-parrot-700 underline underline-offset-4" href="mailto:sales@fjxstudio.com">sales@fjxstudio.com</a><br /><a className="text-parrot-700 underline underline-offset-4" href="https://www.fjxstudio.com/">https://www.fjxstudio.com</a></>,
  },
];

export default function PrivacyPolicyPage() {
  useEffect(() => {
    document.title = 'Privacy Policy | FJX Studio';
    const description = 'Read the FJX Studio Privacy Policy to learn how we collect, use, disclose, and protect personal information and how cookies and analytics are used.';
    let tag = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!tag) {
      tag = document.createElement('meta');
      tag.name = 'description';
      document.head.appendChild(tag);
    }
    tag.content = description;
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main className="mx-auto max-w-4xl px-6 pb-20 pt-32">
        <header className="mb-12">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-parrot-700">FJX Studio</p>
          <h1 className="font-display text-4xl font-extrabold tracking-tight text-charcoal-900 sm:text-5xl">Privacy Policy</h1>
          <p className="mt-4 text-sm text-charcoal-500">Effective date: December 6, 2026</p>
          <p className="mt-6 text-lg leading-relaxed text-charcoal-600">This Policy explains how FJX Studio handles personal information when you visit our Website, contact us, or interact with Website features.</p>
        </header>
        <div className="space-y-9">
          {sections.map((section) => (
            <section key={section.title}>
              <h2 className="font-display text-xl font-bold text-charcoal-900">{section.title}</h2>
              <p className="mt-3 text-base leading-7 text-charcoal-600">{section.content}</p>
            </section>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
