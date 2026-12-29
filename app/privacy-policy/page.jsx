import DynamicLegalPage from "../components/dynamicLegalPage";

export const metadata = {
  title: "Privacy Policy | Webnova Aura Enterprises",
};

export default function PrivacyPolicyPage() {
  return (
    <DynamicLegalPage
      settingKey="privacy_content"
      defaults={{
        eyebrow: "Legal",
        heading: "Privacy Policy",
        updated: "Demo privacy policy",
        sections: [
          {
            title: "Information collected",
            body: "This demo website may collect the name, email, phone number and message submitted through the contact form.",
          },
          {
            title: "How information is used",
            body: "Submitted information is used to demonstrate enquiry handling and is visible only to authorized dashboard users.",
          },
        ],
      }}
    />
  );
}
