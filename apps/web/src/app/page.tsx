import { getMessages } from '@athletiq/i18n';

const t = getMessages();

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center gap-6 px-6 py-24">
      <span className="w-fit font-brand text-2xl font-extrabold italic">{t.app.name}</span>
      <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
        {t.home.title}
      </h1>
      <p className="max-w-xl text-lg text-pretty text-ink-soft dark:text-night-soft">
        {t.home.subtitle}
      </p>
    </main>
  );
}
