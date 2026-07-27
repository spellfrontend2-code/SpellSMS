import {
  privacyPolicyIntroduction,
  privacyPolicyMeta,
  privacyPolicySections,
} from "../constants/PrivacyPolicy";

function PrivacyPolicy() {
  return (
    <div className="h-full w-full flex flex-col justify-center items-center px-50 py-10">
      <div className="p-10 text-justify rounded-xl w-full bg-[var(--bg-section-tint)]">
        <h1 className="text-center text-3xl font-extrabold text-[var(--color-primary)] tracking-wider lg:text-5xl">
          Privacy Policy
        </h1>
        <p className="text-base  font-semibold text-[var(--text-muted)] tracking-wider ">
          Effective Date:{privacyPolicyMeta.effectiveDate}
        </p>
        <p className="text-base  font-semibold text-[var(--text-muted)] tracking-wider ">
          {privacyPolicyIntroduction}
        </p>
        {privacyPolicySections.map((section) => (
          <div key={section.id} className="mt-3 mb-3">
            <h2 className="text-2xl font-bold mb-3 text-[var(--color-primary)]">
              {section.id}. {section.title}
            </h2>

            {section.items.map((item) => (
              <div key={item.id} className="mb-3">
                <p className="text-base text-[var(--text-muted)] tracking-wider ">
                  {" "}
                  <span className="font-bold">{item.id}</span> {item.description}
                </p>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default PrivacyPolicy;
