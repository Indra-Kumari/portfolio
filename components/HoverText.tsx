/** Splits text into letters so each one can lift and glow on hover. */
export default function HoverText({ text }: { text: string }) {
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {text.split(" ").map((word, i) => (
          <span key={i}>
            {i > 0 && " "}
            <span className="inline-block whitespace-nowrap">
              {Array.from(word).map((letter, j) => (
                <span key={j} className="hover-letter">{letter}</span>
              ))}
            </span>
          </span>
        ))}
      </span>
    </>
  );
}
