export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-neutral-200/60 bg-white/80 backdrop-blur-xl transition-colors duration-300 dark:border-neutral-800 dark:bg-neutral-900/80">
      <div className="mx-auto flex h-16 max-w-md items-center px-5">

        <h1 className="text-2xl font-bold tracking-tight text-neutral-900 dark:text-white">
          ClosetLog
        </h1>

      </div>
    </header>
  );
}