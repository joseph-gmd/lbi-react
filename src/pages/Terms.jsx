import PageTitle from "../components/PageTitle";

export default function Terms() {
  return (
    <main className="about-page">
      {/* Page Title */}
      <PageTitle
        title="Terms of Use"
        currentPage="Terms of Use"
      />

        <section className="px-6 lg:px-20 py-16">
        <div className="container mx-auto px-4" data-aos="fade-up">
            <p className="mb-6 text-justify">
            Welcome to the website of Lipa Bank Inc. (the "Bank," "we," "us," or "our"). 
            By accessing or using our website (the "Site"), you agree to comply with and be bound by the following terms and conditions (the "Terms"). 
            If you do not agree to these Terms, please do not use the Site.
            </p>

            <div className="text-justify mb-6">
            <h3 className="text-xl font-semibold mb-2 text-green-900">Acceptance of Terms</h3>
            <p>
                By accessing or using the Site, you acknowledge that you have read, understood, and agree 
                to be bound by these Terms. If you do not agree with any part of these Terms, you must 
                immediately discontinue use of the Site.
            </p>
            </div>

            <div className="text-justify mb-6">
            <h3 className="text-xl font-semibold mb-2 text-green-900">Use of the Website</h3>
            <p>You may use the Site only for lawful purposes and in accordance with these Terms. You agree not to:</p>
            <ul className="list-disc list-inside mt-2 space-y-1">
                <li>Use the Site in any way that violates any applicable local, national, or international law or regulation.</li>
                <li>Interfere with or disrupt the operation of the Site, servers, or networks connected to the Site.</li>
                <li>Attempt to gain unauthorized access to any part of the Site, or any systems or networks connected to the Site.</li>
                <li>Use any automated system or software to extract data from the Site without prior written consent from the Bank.</li>
            </ul>
            </div>

            <div className="text-justify mb-6">
            <h3 className="text-xl font-semibold mb-2 text-green-900">Privacy Policy</h3>
            <p>
                Your use of the Site is also governed by our Privacy Policy, which can be found at{" "}
                <a
                href="/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-green-900 underline"
                >
                LBI Privacy Notice
                </a>. 
                By using the Site, you consent to the practices described in the Privacy Policy.
            </p>
            </div>

            <div className="text-justify mb-6">
            <h3 className="text-xl font-semibold mb-2 text-green-900">Intellectual Property</h3>
            <p>
                All content on the Site, including but not limited to text, images, graphics, logos, trademarks, 
                and software, is owned by or licensed to Lipa Bank Inc. and is protected by copyright, trademark, 
                and other intellectual property laws. You may not use any content from the Site without our express 
                written consent.
            </p>
            </div>

            <div className="text-justify mb-6">
            <h3 className="text-xl font-semibold mb-2 text-green-900">Disclaimers</h3>
            <p>
                The Site is provided "as is" and "as available" without any warranties of any kind, either express 
                or implied, including but not limited to the implied warranties of merchantability, fitness for a 
                particular purpose, or non-infringement.
            </p>
            <p>
                Lipa Bank Inc. does not guarantee that the Site will be available at all times, or that it will be 
                error-free, secure, or free of viruses or other harmful components.
            </p>
            </div>

            <div className="text-justify mb-6">
            <h3 className="text-xl font-semibold mb-2 text-green-900">Limitation of Liability</h3>
            <p>
                To the fullest extent permitted by law, Lipa Bank Inc. shall not be liable for any damages, losses, 
                or expenses arising from your use of, or inability to use, the Site, including without limitation, 
                indirect, incidental, special, or consequential damages, or loss of profits or data.
            </p>
            </div>

            <div className="text-justify mb-6">
            <h3 className="text-xl font-semibold mb-2 text-green-900">Links to Third-Party Websites</h3>
            <p>
                The Site may contain links to third-party websites that are not owned or controlled by Lipa Bank Inc. 
                We are not responsible for the content, privacy policies, or practices of any third-party websites. 
                By using the Site, you expressly release Lipa Bank Inc. from any and all liability arising from your 
                use of any third-party website.
            </p>
            </div>

            <div className="text-justify mb-6">
            <h3 className="text-xl font-semibold mb-2 text-green-900">Termination</h3>
            <p>
                Lipa Bank Inc. reserves the right to suspend or terminate your access to the Site at its sole 
                discretion, without notice, for conduct that violates these Terms or is harmful to other users or 
                the business of Lipa Bank Inc.
            </p>
            </div>

            <div className="text-justify mb-6">
            <h3 className="text-xl font-semibold mb-2 text-green-900">Changes to the Terms</h3>
            <p>
                We reserve the right to modify, update, or change these Terms at any time. Any changes will be 
                effective upon posting on this page with the updated "Effective Date." By continuing to use the 
                Site after such changes, you agree to the updated Terms.
            </p>
            </div>

            <div className="text-justify mb-6">
            <h3 className="text-xl font-semibold mb-2 text-green-900">Governing Law</h3>
            <p>These Terms of Use shall be governed and construed in accordance with the laws of the Republic of the Philippines.</p>
            </div>

            <div className="text-justify">
            <h3 className="text-xl font-semibold mb-2 text-green-900">Contact Information</h3>
            <p>If you have any questions or concerns about these Terms, please contact us at:</p>
            <p className="mt-2">Lipa Bank Inc.</p>
            <p>65 T. M. Kalaw St, Lipa City, Philippines, 4217</p>
            <p>mktg@lipabank.com</p>
            <p>(043) 774-5296 / (043) 272-9820 / 0917 589 1094</p>
            </div>
        </div>
        </section>

    </main>
  );
}
