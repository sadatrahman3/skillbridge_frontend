export default function TermsPage() {
  return (
    <div className="bg-slate-50">
      <div className="bg-slate-900 py-16 text-white">
        <div className="container-main text-center">
          <h1 className="text-3xl font-bold md:text-4xl">Terms of Service</h1>
        </div>
      </div>
      <div className="container-main section-padding">
        <div className="mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
          <p className="mb-4 text-slate-600">
            Welcome to SkillBridge. By accessing or using our platform, you agree to comply with these Terms of Service.
          </p>
          <h2 className="mb-2 mt-6 text-lg font-semibold text-slate-900">
            Account Responsibilities
          </h2>
          <p className="text-slate-600">
            You are responsible for maintaining the confidentiality of your account and password. You agree to provide accurate and complete information.
          </p>
          <h2 className="mb-2 mt-6 text-lg font-semibold text-slate-900">
            Acceptable Use
          </h2>
          <p className="text-slate-600">
            You may not use SkillBridge for illegal, harmful, or fraudulent activities. All listings must be honest, accurate, and compliant with applicable laws.
          </p>
          <h2 className="mb-2 mt-6 text-lg font-semibold text-slate-900">
            Listings and Transactions
          </h2>
          <p className="text-slate-600">
            SkillBridge provides a platform for service discovery. We are not responsible for agreements made between users outside the platform.
          </p>
          <h2 className="mb-2 mt-6 text-lg font-semibold text-slate-900">
            Termination
          </h2>
          <p className="text-slate-600">
            We reserve the right to suspend or terminate accounts that violate these terms or harm the community.
          </p>
        </div>
      </div>
    </div>
  );
}
