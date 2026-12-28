import { Trophy } from "lucide-react";

/** Competition results as highlighted badges, so awards read at a glance. */
export function AwardBadges({ awards }: { awards?: string[] }) {
  if (!awards?.length) return null;
  return (
    <ul className="award-badges" aria-label="Awards and results">
      {awards.map((award) => (
        <li key={award}>
          <Trophy size={13} aria-hidden="true" />
          {award}
        </li>
      ))}
    </ul>
  );
}
