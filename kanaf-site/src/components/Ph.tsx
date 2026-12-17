/** Renders text, showing any [placeholder] in a highlighted span so it is easy to spot and fill in. */
export function Ph({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\])/)
  return (
    <>
      {parts.map((p, i) =>
        p.startsWith('[') ? (
          <span key={i} className="ph">{p}</span>
        ) : (
          <span key={i}>{p}</span>
        ),
      )}
    </>
  )
}
