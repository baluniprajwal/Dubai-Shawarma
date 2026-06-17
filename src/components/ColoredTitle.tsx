export const ColoredTitle = ({ text, className = "" }: { text: string, className?: string }) => {
  return (
    <span className={`inline-block ${className}`}>
      {text.split('').map((char, i) => (
        <span key={i} className={i % 2 === 0 ? 'text-accent' : 'text-brand-yellow'}>
          {char === ' ' ? '\u00A0' : char}
        </span>
      ))}
    </span>
  );
};
