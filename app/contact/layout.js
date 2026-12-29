import { buildMetadata } from "../../lib/buildMetadata";

export const metadata = await buildMetadata("contact");

export default function ContactLayout({ children }) {
  return children;
}
