export default function PrivacyPage() {
  return (
    <div className="bg-slate-50">
      <div className="bg-slate-900 py-16 text-white">
        <div className="container-main text-center">
          <h1 className="text-3xl font-bold md:text-4xl">Privacy Policy</h1>
        </div>
      </div>
      <div className="container-main section-padding">
        <div className="mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
          <p className="mb-4 text-slate-600">
            At SkillBridge, we respect your privacy and are committed to protecting your personal data. This policy explains how we collect, use, and safeguard your information.
          </p>
          <h2 className="mb-2 mt-6 text-lg font-semibold text-slate-900">
            Information We Collect
          </h2>
          <p className="text-slate-600">
            We collect information you provide when creating an account, listing services, or contacting us. This includes your name, email, and service details.
          </p>
          <h2 className="mb-2 mt-6 text-lg font-semibold text-slate-900">
            How We Use Your Data
          </h2>
          <p className="text-slate-600">
            Your data is used to operate the platform, improve user experience, and communicate important updates. We never sell your personal information to third parties.
          </p>
          <h2 className="mb-2 mt-6 text-lg font-semibold text-slate-900">
            Security
          </h2>
          <p className="text-slate-600">
            We use industry-standard security measures including encrypted passwords and secure authentication to protect your data.
          </p>
          <h2 className="mb-2 mt-6 text-lg font-semibold text-slate-900">
            Contact Us
          </h2>
          <p className="text-slate-600">
            If you have questions about this privacy policy, please contact us at support@skillbridge.com.
          </p>
        </div>
      </div>
    </div>
  );
}
