interface EditorialTextProps {
  text: string;
  boldTerms?: string[];
}

export function EditorialText({ text, boldTerms = [] }: EditorialTextProps) {
  if (boldTerms.length === 0) return <>{text}</>;

  const escapedTerms = boldTerms.map((term) =>
    term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
  );
  const parts = text.split(
    new RegExp(`\\b(${escapedTerms.join("|")})\\b`, "g")
  );

  return (
    <>
      {parts.map((part, index) =>
        boldTerms.includes(part) ? (
          <strong key={index}>{part}</strong>
        ) : (
          part
        )
      )}
    </>
  );
}
