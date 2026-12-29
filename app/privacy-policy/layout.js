import { buildMetadata } from "../../lib/buildMetadata";

export const metadata = await buildMetadata("privacy-policy");

export default function PrivacyLayout({ children }) {
  return children;
}
