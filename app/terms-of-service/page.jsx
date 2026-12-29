import DynamicLegalPage from "../components/dynamicLegalPage";

export const metadata = {
  title: "Terms of Service | Webnova Aura Enterprises",
};

export default function TermsPage() {
  return (
    <DynamicLegalPage
      settingKey="terms_content"
      defaults={{
        eyebrow: "Legal",
        heading: "Terms of Service",
        updated: "Demo terms",
        sections: [
          {
            title: "Demo website",
            body: "This website is a demonstration for Webnova Aura Enterprises. Contact details and portfolio concepts may be fictional.",
          },
          {
            title: "Use of services",
            body: "Website visitors should not treat demo content as real client work, credentials or a live commercial offer.",
          },
        ],
      }}
    />
  );
}
