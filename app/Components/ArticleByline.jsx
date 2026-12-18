import Link from "next/link";
import { findAuthor } from "../config/editorial";

/**
 * Byline for blog posts, guides and case studies (audit PF-05).
 * Shows a verified author from config/editorial.ts AUTHORS when the record names
 * one; otherwise "By the ClickMasters team", which matches the Organization the
 * Article/BlogPosting JSON-LD names as author. Never shows an unverified person.
 */
export default function ArticleByline({ author, className }) {
  const person = findAuthor(author);
  if (!person) return <span className={className}>By the ClickMasters team</span>;
  const name = person.url ? (
    <Link href={person.url} rel="author" className="font-medium text-gray-700 underline decoration-gray-300 underline-offset-2 hover:text-[#AF00E8]">
      {person.name}
    </Link>
  ) : (
    <span className="font-medium text-gray-700">{person.name}</span>
  );
  return (
    <span className={className}>
      By {name}, {person.jobTitle}
    </span>
  );
}
