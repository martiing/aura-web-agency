"use client";

import { createContext, useContext, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import type { Locale } from "./locales";

export { locales, defaultLocale } from "./locales";
export type { Locale };

export const content = {
  en: {
    nav: {
      services: "Services",
      work: "Work",
      process: "Process",
      contact: "Contact",
      cta: "Start a project",
    },
    hero: {
      eyebrow: "Digital agency — web design & development",
      titleLine1: "Your business,",
      titleLine2: "with an aura.",
      subtitle:
        "We design and build modern websites for local businesses — making you easier to understand, trust, and contact.",
      ctaPrimary: "Start a project",
      ctaSecondary: "See our work",
      trust: ["Custom-built", "Bilingual", "Mobile-first"],
    },
    services: {
      eyebrow: "What we do",
      title: "Three ways we build your presence",
      lead: "Pick the path that fits where your business is today.",
      items: [
        {
          n: "01",
          title: "Website from zero",
          body: "A brand-new professional website built from the ground up — structure, design, and content shaped around your business.",
          features: ["Custom design", "Responsive build", "Clear structure"],
          price: "Price on request",
        },
        {
          n: "02",
          title: "Redesign & rebuild",
          body: "We turn an outdated, slow, or broken website into a fast, modern, fully functional one.",
          features: ["Modern redesign", "Performance fix", "Full rebuild"],
          price: "Price on request",
        },
        {
          n: "03",
          title: "Custom website + care",
          body: "A fully custom site built to your brief, with SEO optimization and free monthly maintenance for the first 6 months after launch.",
          features: ["Made to brief", "SEO optimization", "6 months of support"],
          price: "Price on request",
        },
      ],
    },
    process: {
      eyebrow: "How we work",
      title: "A clear path from idea to launch",
      steps: [
        {
          n: "01",
          title: "Discovery",
          body: "We learn your business, your goals, and the exact problem to solve.",
        },
        {
          n: "02",
          title: "Design",
          body: "We craft the look, structure, and feel — built around your brand.",
        },
        {
          n: "03",
          title: "Build",
          body: "We develop a fast, responsive, modern website.",
        },
        {
          n: "04",
          title: "Launch & care",
          body: "We launch, optimize, and support you after go-live.",
        },
      ],
    },
    work: {
      eyebrow: "Selected work",
      title: "Our portfolio is taking shape",
      body: "Featured projects and concept builds will appear here soon. The space is ready — the work is on its way.",
      placeholder: "Coming soon",
      slots: ["Project 01", "Project 02", "Project 03"],
    },
    intake: {
      eyebrow: "Smart intake",
      title: "Tell us what your business needs",
      body: "Pick where you are and we’ll point you to the right solution. A few quick questions — no commitment.",
      options: ["New website", "Redesign", "Online store", "Not sure yet"],
      cta: "Start your brief",
    },
    wizard: {
      title: "Start your project",
      stepLabel: "Step",
      ofLabel: "of",
      back: "Back",
      recommendLabel: "Based on your answers, we’d suggest",
      contactTitle: "How can we reach you?",
      submit: "Send my brief",
      successTitle: "All set!",
      success:
        "Your brief is ready — we’re opening your email so you can send it. We’ll reply with the right next step.",
      required: "Please add your name and email.",
      steps: [
        {
          q: "What do you need?",
          options: [
            "A new website",
            "A redesign of my site",
            "An online store",
            "Not sure yet",
          ],
        },
        {
          q: "What kind of business is it?",
          options: [
            "Restaurant",
            "Café or bar",
            "Salon & beauty",
            "Studio",
            "Shop",
            "Services",
            "Other",
          ],
        },
        {
          q: "Where are you right now?",
          options: [
            "I don’t have a website yet",
            "I have one, but it’s outdated",
            "I have one, it needs specific work",
          ],
        },
        {
          q: "When would you like to start?",
          options: [
            "As soon as possible",
            "In the next 1–3 months",
            "Just exploring for now",
          ],
        },
      ],
      fields: {
        name: "Your name",
        business: "Business name",
        email: "Email",
        phone: "Phone (optional)",
        note: "Anything else? (optional)",
      },
    },
    contact: {
      eyebrow: "Contact",
      title: "Let’s build it",
      body: "Tell us about your business and what you need. We’ll reply with the right next step.",
      form: {
        name: "Your name",
        business: "Business name",
        email: "Email",
        message: "What do you need?",
        submit: "Send message",
        sent: "Thanks — opening your email…",
      },
      prefill: "I’m interested in",
      directTitle: "Or reach us directly",
      emailLabel: "Email",
      phoneLabel: "Phone",
      instagramLabel: "Instagram",
    },
    footer: {
      tagline: "Modern websites for businesses that want to be seen.",
      nav: "Navigate",
      reach: "Reach us",
      rights: "All rights reserved.",
    },
  },
  bg: {
    nav: {
      services: "Услуги",
      work: "Проекти",
      process: "Процес",
      contact: "Контакти",
      cta: "Започни проект",
    },
    hero: {
      eyebrow: "Дигитална агенция — уеб дизайн и разработка",
      titleLine1: "Вашият бизнес,",
      titleLine2: "със своя аура.",
      subtitle:
        "Проектираме и създаваме модерни уебсайтове за локални бизнеси — за да сте по-разбираеми, по-надеждни и по-лесни за контакт.",
      ctaPrimary: "Започни проект",
      ctaSecondary: "Виж проектите",
      trust: ["Изцяло персонализирани", "Двуезични", "Mobile-first"],
    },
    services: {
      eyebrow: "Какво правим",
      title: "Три начина да изградим вашето присъствие",
      lead: "Изберете пътя, който отговаря на това къде е бизнесът ви днес.",
      items: [
        {
          n: "01",
          title: "Уебсайт от нулата",
          body: "Чисто нов професионален уебсайт, изграден от основата — структура, дизайн и съдържание около вашия бизнес.",
          features: ["Персонализиран дизайн", "Responsive разработка", "Ясна структура"],
          price: "Цена при запитване",
        },
        {
          n: "02",
          title: "Редизайн и преизграждане",
          body: "Превръщаме остарял, бавен или неработещ сайт в бърз, модерен и напълно функциониращ.",
          features: ["Модерен редизайн", "Оптимизация на скоростта", "Пълно преизграждане"],
          price: "Цена при запитване",
        },
        {
          n: "03",
          title: "Персонализиран сайт + грижа",
          body: "Изцяло персонализиран сайт по ваше задание, със SEO оптимизация и безплатна месечна поддръжка през първите 6 месеца след старта.",
          features: ["По задание", "SEO оптимизация", "6 месеца поддръжка"],
          price: "Цена при запитване",
        },
      ],
    },
    process: {
      eyebrow: "Как работим",
      title: "Ясен път от идея до старт",
      steps: [
        {
          n: "01",
          title: "Запознаване",
          body: "Опознаваме вашия бизнес, целите и точния проблем за решаване.",
        },
        {
          n: "02",
          title: "Дизайн",
          body: "Изграждаме визия, структура и усещане — около вашата марка.",
        },
        {
          n: "03",
          title: "Разработка",
          body: "Разработваме бърз, responsive и модерен уебсайт.",
        },
        {
          n: "04",
          title: "Старт и грижа",
          body: "Пускаме, оптимизираме и ви поддържаме след старта.",
        },
      ],
    },
    work: {
      eyebrow: "Избрани проекти",
      title: "Портфолиото ни се оформя",
      body: "Избрани проекти и концепции скоро ще се появят тук. Мястото е готово — проектите идват.",
      placeholder: "Очаквайте скоро",
      slots: ["Проект 01", "Проект 02", "Проект 03"],
    },
    intake: {
      eyebrow: "Бърза заявка",
      title: "Кажете ни какво търси вашият бизнес",
      body: "Изберете къде сте и ще ви насочим към правилното решение. Няколко бързи въпроса — без ангажимент.",
      options: ["Нов уебсайт", "Редизайн", "Онлайн магазин", "Още не съм сигурен"],
      cta: "Започни заявка",
    },
    wizard: {
      title: "Започни проекта",
      stepLabel: "Стъпка",
      ofLabel: "от",
      back: "Назад",
      recommendLabel: "Според отговорите ви бихме предложили",
      contactTitle: "Как да се свържем с вас?",
      submit: "Изпрати заявката",
      successTitle: "Готово!",
      success:
        "Заявката ви е готова — отваряме имейла ви, за да я изпратите. Ще отговорим с правилната следваща стъпка.",
      required: "Моля, добавете име и имейл.",
      steps: [
        {
          q: "Какво ви трябва?",
          options: [
            "Нов уебсайт",
            "Редизайн на сайта ми",
            "Онлайн магазин",
            "Още не съм сигурен",
          ],
        },
        {
          q: "Какъв е вашият бизнес?",
          options: [
            "Ресторант",
            "Кафе или бар",
            "Салон и красота",
            "Студио",
            "Магазин",
            "Услуги",
            "Друго",
          ],
        },
        {
          q: "Къде сте в момента?",
          options: [
            "Още нямам сайт",
            "Имам, но е остарял",
            "Имам, но трябва конкретна работа",
          ],
        },
        {
          q: "Кога искате да започнете?",
          options: [
            "Възможно най-скоро",
            "През следващите 1–3 месеца",
            "Засега само проучвам",
          ],
        },
      ],
      fields: {
        name: "Вашето име",
        business: "Име на бизнеса",
        email: "Имейл",
        phone: "Телефон (по избор)",
        note: "Нещо друго? (по избор)",
      },
    },
    contact: {
      eyebrow: "Контакт",
      title: "Нека го изградим",
      body: "Разкажете ни за вашия бизнес и какво ви трябва. Ще отговорим с правилната следваща стъпка.",
      form: {
        name: "Вашето име",
        business: "Име на бизнеса",
        email: "Имейл",
        message: "Какво ви трябва?",
        submit: "Изпрати запитване",
        sent: "Благодарим — отваряме имейла ви…",
      },
      prefill: "Интересувам се от",
      directTitle: "Или се свържете директно",
      emailLabel: "Имейл",
      phoneLabel: "Телефон",
      instagramLabel: "Instagram",
    },
    footer: {
      tagline: "Модерни уебсайтове за бизнеси, които искат да бъдат забелязани.",
      nav: "Навигация",
      reach: "Свържете се",
      rights: "Всички права запазени.",
    },
  },
} as const;

export const CONTACT = {
  email: "auraweb.agency2026@gmail.com",
  phones: ["0888 498 274", "0877 273 729"],
  phonesRaw: ["+359888498274", "+359877273729"],
  instagram: "auraweb.agency",
  instagramUrl: "https://instagram.com/auraweb.agency",
};

type Dict = (typeof content)["en"];

interface LocaleContextValue {
  locale: Locale;
  setLocale: (l: Locale) => void;
  toggle: () => void;
  t: Dict;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({
  locale,
  children,
}: {
  locale: Locale;
  children: ReactNode;
}) {
  const router = useRouter();

  const setLocale = (l: Locale) => {
    if (l !== locale) router.push(`/${l}`, { scroll: false });
  };
  const toggle = () => setLocale(locale === "bg" ? "en" : "bg");

  return (
    <LocaleContext.Provider
      value={{ locale, setLocale, toggle, t: content[locale] as Dict }}
    >
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error("useLocale must be used within LocaleProvider");
  return ctx;
}
