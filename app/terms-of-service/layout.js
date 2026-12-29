import { buildMetadata } from "../../lib/buildMetadata";

export const metadata = await buildMetadata("terms-of-service");

export default function TermsLayout({ children }) {
  return children;
}
