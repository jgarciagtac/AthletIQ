import { getMessages } from '@athletiq/i18n';

const t = getMessages();

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center gap-6 px-6 py-24">
      <span className="w-fit rounded-pill bg-brand-100 px-3 py-1 text-sm font-medium text-brand-700">
        {t.app.name}
      </span>
      <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
        {t.home.title}
      </h1>
      <p className="max-w-xl text-lg text-pretty text-ink-600 dark:text-ink-300">
        {t.home.subtitle}
      </p>
    </main>
  );
}
