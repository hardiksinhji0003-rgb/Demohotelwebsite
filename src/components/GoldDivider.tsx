export function GoldDivider({ variant = 'dark' }: { variant?: 'dark' | 'light' }) {
  return (
    <div
      className={`w-full py-1 ${variant === 'light' ? 'bg-[#F8F5EE]' : 'bg-[#060913]'}`}
      aria-hidden="true"
    >
      <div className="mx-auto flex max-w-6xl items-center px-6">
        <div className="gold-hairline h-px flex-1" />
        <div className="mx-4 h-2 w-2 rotate-45 border border-[#D4AF6A]/70 bg-transparent" />
        <div className="gold-hairline h-px flex-1" />
      </div>
    </div>
  );
}
