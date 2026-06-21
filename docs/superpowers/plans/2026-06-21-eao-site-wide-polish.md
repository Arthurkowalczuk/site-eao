# EAO Site-Wide Polish Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Transformar as dez rotas do site em uma experiência EAO consistente, acessível, responsiva e visualmente própria, preservando conteúdo, URLs e identidade institucional.

**Architecture:** A implementação começa por contratos automatizados que protegem acessibilidade e padrões visuais. Em seguida, consolida tokens e componentes compartilhados (`PageHero`, `SectionIntro`, `ActionLink`) e aplica esses fundamentos em grupos de páginas, deixando as recomposições maiores de `Comunidade` e `Contato` para uma etapa isolada. O site permanece estático, com Server Components como padrão e Client Components apenas nos exploradores já interativos.

**Tech Stack:** Next.js 16 App Router, React 19, TypeScript, Tailwind CSS 4, Public Sans Variable, Lucide React, Node test runner, Playwright Core para QA local, Vercel static export.

---

## File Map

### Create

- `tests/ui-contracts.test.mjs`: contratos estruturais e anti-regressão do sistema visual.
- `app/components/PageHero.tsx`: herói configurável para páginas internas.
- `app/components/SectionIntro.tsx`: abertura de seção sem depender de eyebrow repetido.
- `app/components/ActionLink.tsx`: ações primária, secundária e discreta com o mesmo ciclo de estados.
- `app/components/SchoolIcon.tsx`: mapeamento tipado para uma única família Lucide.

### Modify

- `package.json`, `package-lock.json`: dependência de ícones e script de testes.
- `app/globals.css`: tokens, movimento, skip link e remoção de padrões proibidos.
- `app/layout.tsx`: skip link, identificador do conteúdo e metadados base.
- `app/components/Navbar.tsx`: altura, áreas de interação, estado mobile e ícones.
- `app/components/Footer.tsx`: hierarquia, ícones e redução de microtexto.
- `app/page.tsx`: simplificação do herói, remoção de SVGs manuais e faixa lateral mobile.
- `app/sobre/page.tsx`, `app/ensino/page.tsx`, `app/estudantes/page.tsx`, `app/rotina/page.tsx`, `app/cardapio/page.tsx`, `app/documentos/page.tsx`, `app/comunidade/page.tsx`, `app/noticias/page.tsx`, `app/contato/page.tsx`: heróis próprios, metadados, ritmo e refinamento de conteúdo.
- `app/rotina/ScheduleExplorer.tsx`, `app/cardapio/CardapioExplorer.tsx`: estados visuais, ícones e feedback de seleção.
- `DESIGN.md`, `.impeccable/design.json`: atualização final apenas se os tokens implementados divergirem do sistema aprovado.

---

### Task 1: Add UI Contract Tests

**Files:**
- Create: `tests/ui-contracts.test.mjs`
- Modify: `package.json`
- Test: `tests/ui-contracts.test.mjs`

- [ ] **Step 1: Add the test script**

Add to `package.json`:

```json
{
  "scripts": {
    "test": "node --test tests/*.test.mjs",
    "lint": "eslint"
  }
}
```

- [ ] **Step 2: Write the failing contract suite**

Create `tests/ui-contracts.test.mjs`:

```js
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

const routePages = [
  "app/sobre/page.tsx",
  "app/ensino/page.tsx",
  "app/estudantes/page.tsx",
  "app/rotina/page.tsx",
  "app/cardapio/page.tsx",
  "app/documentos/page.tsx",
  "app/comunidade/page.tsx",
  "app/noticias/page.tsx",
  "app/contato/page.tsx",
];

test("every internal route owns descriptive metadata", () => {
  for (const path of routePages) {
    const source = read(path);
    assert.match(source, /export const metadata: Metadata = \{/u, path);
    assert.match(source, /description:\s*["']/u, path);
  }
});

test("internal routes use the shared PageHero", () => {
  for (const path of routePages) {
    assert.match(read(path), /<PageHero/u, path);
  }
});

test("layout exposes a keyboard skip link and main target", () => {
  const source = read("app/layout.tsx");
  assert.match(source, /href="#main-content"/u);
  assert.match(source, /<main id="main-content"/u);
});

test("source has no hand-authored SVG or colored side stripe", () => {
  const files = [
    "app/page.tsx",
    "app/components/Footer.tsx",
    "app/cardapio/CardapioExplorer.tsx",
    "app/globals.css",
  ];
  for (const path of files) {
    const source = read(path);
    assert.doesNotMatch(source, /<svg\b/u, path);
    assert.doesNotMatch(source, /border-l-[2-9]|feature-card::before/u, path);
  }
});
```

- [ ] **Step 3: Run the suite and verify the baseline fails**

Run: `npm test`

Expected: FAIL for missing metadata, missing `PageHero`, missing skip link, inline SVGs and mobile side stripe.

- [ ] **Step 4: Commit the regression contracts**

```bash
git add package.json tests/ui-contracts.test.mjs
git commit -m "test: add EAO UI regression contracts"
```

---

### Task 2: Build the Shared Visual Foundation

**Files:**
- Create: `app/components/PageHero.tsx`
- Create: `app/components/SectionIntro.tsx`
- Create: `app/components/ActionLink.tsx`
- Create: `app/components/SchoolIcon.tsx`
- Modify: `package.json`
- Modify: `package-lock.json`
- Modify: `app/globals.css`
- Modify: `app/layout.tsx`
- Test: `tests/ui-contracts.test.mjs`

- [ ] **Step 1: Install the single icon family**

Run: `npm install lucide-react`

Expected: `lucide-react` appears under dependencies and the lockfile updates.

- [ ] **Step 2: Add semantic tokens and motion constants**

Extend `:root` in `app/globals.css` with:

```css
:root {
  --color-eao-deep: #062e22;
  --color-eao-forest: #0b3f2e;
  --color-eao-leaf: #43874c;
  --color-eao-spring: #8fbd58;
  --color-eao-soft: #b7d889;
  --color-canvas: #f4f7f1;
  --color-surface: #ffffff;
  --color-ink: #0f172a;
  --color-muted-ink: #475569;
  --color-border: #d6e0d8;
  --radius-control: 8px;
  --motion-quick: 120ms;
  --motion-standard: 220ms;
  --motion-slow: 420ms;
  --ease-eao: cubic-bezier(0.2, 0, 0, 1);
}

.skip-link {
  position: fixed;
  left: 1rem;
  top: 1rem;
  z-index: 100;
  transform: translateY(-160%);
  border-radius: var(--radius-control);
  background: var(--color-eao-deep);
  color: white;
  padding: 0.75rem 1rem;
  font-weight: 800;
  transition: transform var(--motion-standard) var(--ease-eao);
}

.skip-link:focus {
  transform: translateY(0);
}
```

Delete `.feature-card::before` and its 4px colored side stripe.

- [ ] **Step 3: Create the icon mapping**

Create `app/components/SchoolIcon.tsx`:

```tsx
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  Clock3,
  FileText,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  School,
  UsersRound,
  Utensils,
} from "lucide-react";

const icons = {
  arrow: ArrowRight,
  book: BookOpen,
  calendar: CalendarDays,
  clock: Clock3,
  document: FileText,
  graduation: GraduationCap,
  mail: Mail,
  pin: MapPin,
  phone: Phone,
  school: School,
  users: UsersRound,
  meal: Utensils,
};

export type SchoolIconName = keyof typeof icons;

export default function SchoolIcon({
  name,
  className = "h-5 w-5",
}: {
  name: SchoolIconName;
  className?: string;
}) {
  const Icon = icons[name];
  return <Icon aria-hidden="true" className={className} strokeWidth={1.8} />;
}
```

- [ ] **Step 4: Create the shared page hero**

Create `app/components/PageHero.tsx`:

```tsx
import Image from "next/image";
import type { ReactNode } from "react";

type PageHeroProps = {
  label: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  aside?: ReactNode;
  compact?: boolean;
};

export default function PageHero({
  label,
  title,
  description,
  image,
  imageAlt,
  imagePosition = "center",
  aside,
  compact = false,
}: PageHeroProps) {
  return (
    <section className="relative isolate overflow-hidden bg-[var(--color-eao-deep)] text-white">
      <Image
        src={image}
        alt={imageAlt}
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover opacity-45"
        style={{ objectPosition: imagePosition }}
      />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(6,46,34,.98)_0%,rgba(6,46,34,.88)_48%,rgba(6,46,34,.5)_100%)]" />
      <div className={`mx-auto grid max-w-7xl gap-8 px-5 sm:px-8 lg:grid-cols-[1fr_auto] lg:items-end ${compact ? "py-12 sm:py-14" : "py-16 sm:py-20"}`}>
        <div className="max-w-4xl">
          <p className="text-sm font-extrabold text-[var(--color-eao-soft)]">{label}</p>
          <h1 className="mt-3 text-4xl font-black leading-[1.08] sm:text-5xl">{title}</h1>
          <p className="mt-5 max-w-3xl text-base leading-8 text-white/80">{description}</p>
        </div>
        {aside ? <div className="lg:min-w-72">{aside}</div> : null}
      </div>
    </section>
  );
}
```

- [ ] **Step 5: Create section and action primitives**

Create `app/components/SectionIntro.tsx`:

```tsx
export default function SectionIntro({
  title,
  description,
  label,
}: {
  title: string;
  description?: string;
  label?: string;
}) {
  return (
    <div className="max-w-3xl">
      {label ? <p className="text-sm font-extrabold text-[var(--color-eao-leaf)]">{label}</p> : null}
      <h2 className="mt-2 text-3xl font-black leading-tight text-[var(--color-ink)] sm:text-4xl">{title}</h2>
      {description ? <p className="mt-4 max-w-[70ch] text-base leading-8 text-[var(--color-muted-ink)]">{description}</p> : null}
    </div>
  );
}
```

Create `app/components/ActionLink.tsx`:

```tsx
import Link from "next/link";
import type { ReactNode } from "react";

const variants = {
  primary: "bg-[var(--color-eao-forest)] text-white hover:bg-[var(--color-eao-leaf)]",
  secondary: "border border-[var(--color-eao-forest)] bg-white text-[var(--color-eao-forest)] hover:bg-[var(--color-canvas)]",
  subtle: "text-[var(--color-eao-forest)] hover:text-[var(--color-eao-leaf)]",
};

export default function ActionLink({ href, children, variant = "primary" }: {
  href: string;
  children: ReactNode;
  variant?: keyof typeof variants;
}) {
  return (
    <Link href={href} className={`inline-flex min-h-12 items-center justify-center rounded-lg px-5 text-sm font-extrabold transition duration-200 active:scale-[.98] ${variants[variant]}`}>
      {children}
    </Link>
  );
}
```

- [ ] **Step 6: Add the skip link and main target**

Modify `app/layout.tsx`:

```tsx
<body>
  <a className="skip-link" href="#main-content">Pular para o conteúdo</a>
  <Navbar />
  <main id="main-content" tabIndex={-1}>{children}</main>
  <Footer />
</body>
```

- [ ] **Step 7: Run focused contracts**

Run: `npm test`

Expected: skip-link test passes; route hero and metadata tests remain failing until subsequent tasks.

- [ ] **Step 8: Commit the shared foundation**

```bash
git add package.json package-lock.json app/globals.css app/layout.tsx app/components/PageHero.tsx app/components/SectionIntro.tsx app/components/ActionLink.tsx app/components/SchoolIcon.tsx
git commit -m "feat: add shared EAO visual foundation"
```

---

### Task 3: Refine Global Navigation, Footer, and Home

**Files:**
- Modify: `app/components/Navbar.tsx`
- Modify: `app/components/Footer.tsx`
- Modify: `app/page.tsx`
- Modify: `app/globals.css`
- Test: `tests/ui-contracts.test.mjs`

- [ ] **Step 1: Replace manual icon functions**

Remove `iconPaths`, `Icon`, `ArrowIcon` and Footer's inline SVG. Import `SchoolIcon` and map existing names to the approved icon vocabulary:

```tsx
<SchoolIcon name="graduation" className="h-7 w-7" />
<SchoolIcon name="arrow" className="h-4 w-4" />
<SchoolIcon name="calendar" className="h-6 w-6" />
```

- [ ] **Step 2: Keep the navigation under the 80px cap**

Change the nav shell to:

```tsx
<nav className="mx-auto flex min-h-20 max-w-[1536px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
```

Each desktop item uses `min-h-11`, and the logo mark scales to 56px maximum on desktop. The mobile menu button stays 44px and gains `active:scale-95` with a 120ms transition.

- [ ] **Step 3: Simplify the home hero hierarchy**

Keep the photo, headline and two CTAs. Remove the decorative hero kicker dot, the three identity chips and the floating campus seal. Preserve the mobile photo panel and the `1956` fact inside it. The resulting hero stack is:

```tsx
<h1>Educação que transforma, futuro que inspira.</h1>
<p>Há 70 anos formando cidadãos conscientes, críticos e preparados para os desafios do amanhã.</p>
<div className="mt-7 flex flex-col gap-3 sm:flex-row">
  <ActionLink href="/sobre">Conheça nossa escola</ActionLink>
  <ActionLink href="/contato" variant="secondary">Fale com a secretaria</ActionLink>
</div>
```

- [ ] **Step 4: Remove the mobile side stripe and slow stagger**

Delete `.feature-card::before`. Keep feature-card entrance delays at 0ms, 50ms, 100ms and 150ms, under the 200ms cascade budget.

- [ ] **Step 5: Raise small text and target sizes**

All visible home labels become at least 12px. `Área dos estudantes` becomes `min-h-11`. Desktop navigation targets become 44px high.

- [ ] **Step 6: Run contracts and production build**

Run: `npm test && npm run lint && npm run build`

Expected: no SVG or side-stripe contract failures; build generates all routes.

- [ ] **Step 7: Commit shell and home**

```bash
git add app/components/Navbar.tsx app/components/Footer.tsx app/page.tsx app/globals.css
git commit -m "feat: refine EAO shell and homepage"
```

---

### Task 4: Upgrade Student Service Pages

**Files:**
- Modify: `app/estudantes/page.tsx`
- Modify: `app/rotina/page.tsx`
- Modify: `app/rotina/ScheduleExplorer.tsx`
- Modify: `app/cardapio/page.tsx`
- Modify: `app/cardapio/CardapioExplorer.tsx`
- Modify: `app/documentos/page.tsx`
- Test: `tests/ui-contracts.test.mjs`

- [ ] **Step 1: Add exact metadata for Estudantes**

```tsx
export const metadata: Metadata = {
  title: "Estudantes e Famílias | Escola Ernesto Alves",
  description: "Acesse rotina, cardápio, documentos, avaliações e informações para estudantes e famílias da Escola Ernesto Alves.",
};
```

- [ ] **Step 2: Replace service-page heroes with PageHero**

Use these exact props:

| Route | Label | Image | Position |
|---|---|---|---|
| Estudantes | `Estudantes e famílias` | `/images/escola/campus-jardim.jpg` | `center 58%` |
| Rotina | `Rotina escolar 2026` | `/images/escola/campus-frente-02.jpg` | `center 52%` |
| Cardápio | `Alimentação escolar` | `/escola.jpeg` | `center 58%` |
| Documentos | `Documentos e formulários` | `/images/escola/campus-vertical-01.jpg` | `center 42%` |

Each route retains its current H1 and description. `Cardápio` passes its three facts through `aside`; `Rotina` moves its dates below the hero to keep the hero focused.

- [ ] **Step 3: Remove decorative numbering from student shortcuts**

Replace service markers `01` to `04` with semantic Lucide icons from `SchoolIcon`. Preserve link labels and destinations. Remove the overlay border from the convivência photograph.

- [ ] **Step 4: Give the image-only link an accessible name**

```tsx
<a
  href="/images/escola/horario-pracinha-2026.jpg"
  target="_blank"
  rel="noreferrer"
  aria-label="Abrir imagem ampliada do horário da pracinha"
>
```

- [ ] **Step 5: Refine selector feedback**

In both explorers, use `SchoolIcon` instead of inline SVG, add `active:scale-[.98]`, keep `aria-pressed`, and use `transition duration-200`. Do not animate schedule row layout.

- [ ] **Step 6: Run contracts and interactive checks**

Run: `npm test && npm run lint && npm run build`

Then verify at 390px:

- Cardápio changes between week 1 and week 5.
- Rotina changes to Tarde and Ensino Médio.
- No horizontal overflow.
- Every interactive target is at least 44px.

- [ ] **Step 7: Commit service pages**

```bash
git add app/estudantes app/rotina app/cardapio app/documentos
git commit -m "feat: upgrade student service pages"
```

---

### Task 5: Upgrade Institutional Pages

**Files:**
- Modify: `app/sobre/page.tsx`
- Modify: `app/ensino/page.tsx`
- Modify: `app/noticias/page.tsx`
- Test: `tests/ui-contracts.test.mjs`

- [ ] **Step 1: Add exact route metadata**

```tsx
// /sobre
export const metadata: Metadata = {
  title: "A Escola | 70 Anos da Ernesto Alves",
  description: "Conheça a história, a equipe diretiva e a identidade da Escola Estadual Ernesto Alves de Oliveira.",
};

// /ensino
export const metadata: Metadata = {
  title: "Ensino | Escola Ernesto Alves",
  description: "Conheça as etapas de ensino, critérios de avaliação, projetos e organização pedagógica da Escola Ernesto Alves.",
};

// /noticias
export const metadata: Metadata = {
  title: "Agenda Escolar 2026 | Escola Ernesto Alves",
  description: "Consulte eventos, reuniões, recessos e datas oficiais do calendário escolar de 2026.",
};
```

- [ ] **Step 2: Apply unique hero treatments**

Use:

| Route | Image | Position |
|---|---|---|
| Sobre | `/images/escola/campus-frente-01.jpg` | `center 48%` |
| Ensino | `/images/escola/campus-caminho.jpg` | `center 52%` |
| Notícias | `/images/escola/campus-frente-02.jpg` | `center 64%` |

`Sobre` and `Notícias` use standard hero height. `Ensino` uses `compact` because the structured content begins immediately below.

- [ ] **Step 3: Reduce eyebrow repetition**

Keep one label in each hero and no more than one additional section label per page. Use `SectionIntro` without `label` for the remaining sections.

- [ ] **Step 4: Replace evaluation progress tracks**

If evaluation criteria use filled background tracks, replace them with a plain two-column value layout:

```tsx
<div className="grid grid-cols-[1fr_auto] items-baseline gap-5 border-b border-[var(--color-border)] py-4">
  <span className="font-bold text-[var(--color-ink)]">Avaliação trimestral escrita</span>
  <strong className="tabular-nums text-[var(--color-eao-forest)]">6,0</strong>
</div>
```

- [ ] **Step 5: Run tests and commit**

Run: `npm test && npm run lint && npm run build`

Expected: all institutional routes use `PageHero`, own metadata and build successfully.

```bash
git add app/sobre app/ensino app/noticias
git commit -m "feat: refine institutional pages"
```

---

### Task 6: Recompose Community and Contact

**Files:**
- Modify: `app/comunidade/page.tsx`
- Modify: `app/contato/page.tsx`
- Test: `tests/ui-contracts.test.mjs`

- [ ] **Step 1: Add exact metadata and heroes**

```tsx
// /comunidade
export const metadata: Metadata = {
  title: "Comunidade Escolar | Escola Ernesto Alves",
  description: "Conheça os espaços de participação, projetos e iniciativas que aproximam escola, estudantes e famílias.",
};

// /contato
export const metadata: Metadata = {
  title: "Contato | Escola Ernesto Alves",
  description: "Encontre telefone, WhatsApp, endereço, mapa e canais oficiais de atendimento da Escola Ernesto Alves.",
};
```

Use `campus-caminho.jpg` in Comunidade and `campus-frente-01.jpg` in Contato.

- [ ] **Step 2: Replace the three-identical-card community row**

Create one asymmetric section:

```tsx
<section className="bg-white py-16 sm:py-20">
  <div className="mx-auto grid max-w-7xl gap-8 px-5 sm:px-8 lg:grid-cols-[1.05fr_.95fr]">
    <div className="relative min-h-[420px] overflow-hidden rounded-lg">
      <Image
        src="/images/escola/campus-caminho.jpg"
        alt="Caminho arborizado no pátio da Escola Ernesto Alves"
        fill
        sizes="(max-width: 1024px) 100vw, 52vw"
        className="object-cover"
      />
    </div>
    <div className="divide-y divide-[var(--color-border)]">
      {participation.map((item) => (
        <article key={item.title} className="grid grid-cols-[2.75rem_1fr] gap-4 py-6 first:pt-0 last:pb-0">
          <span className="grid h-11 w-11 place-items-center rounded-lg bg-[var(--color-canvas)] text-[var(--color-eao-leaf)]">
            <SchoolIcon name="users" />
          </span>
          <div>
            <h2 className="text-xl font-black text-[var(--color-ink)]">{item.title}</h2>
            <p className="mt-2 text-base leading-7 text-[var(--color-muted-ink)]">{item.text}</p>
          </div>
        </article>
      ))}
    </div>
  </div>
</section>
```

Each row uses `SchoolIcon`, title and existing official description. No shadowed cards.

- [ ] **Step 3: Turn contact channels into direct actions**

Render telephone, WhatsApp and map as three rows with icon, label, value and action verb. Add `rel="noreferrer"` to external targets and keep phone semantics:

```tsx
<a href="tel:+555137113845">Ligar para 51 3711-3845</a>
<a href="https://wa.me/5551999773747" target="_blank" rel="noreferrer">Abrir WhatsApp</a>
<a href={mapsUrl} target="_blank" rel="noreferrer">Abrir no mapa</a>
```

- [ ] **Step 4: Add practical service guidance**

Contato keeps the existing topics as a short paragraph and adds a concise list: documentos, matrícula, transferências, turnos e rotina. Do not invent hours beyond “segunda a sexta, em horário escolar”.

- [ ] **Step 5: Run tests and visual comparison**

Run: `npm test && npm run lint && npm run build`

Take desktop and mobile screenshots of `/comunidade` and `/contato`. Confirm that neither page uses three equal cards and both have an obvious next action above the fold.

- [ ] **Step 6: Commit the recomposed pages**

```bash
git add app/comunidade app/contato
git commit -m "feat: recompose community and contact pages"
```

---

### Task 7: Run Full Quality Gates

**Files:**
- Modify if required: files identified by validation
- Test: `tests/ui-contracts.test.mjs`

- [ ] **Step 1: Run source checks**

```bash
npm test
npm run lint
npm run build
git diff --check
```

Expected: all commands exit 0 and the production build generates all 13 static pages.

- [ ] **Step 2: Run the Impeccable detector**

```powershell
node C:\Users\amkow\.codex\skills\impeccable\scripts\detect.mjs --json app
```

Expected: empty JSON array or only reviewed false positives.

- [ ] **Step 3: Run browser QA matrix**

Test all ten routes at 375px, 390px, 768px, 1024px and 1440px. Collect for each route:

- HTTP 200
- zero horizontal overflow
- one H1
- no broken visible images
- no unnamed interactive element
- no target smaller than 44px on mobile
- no content at opacity 0 with reduced motion

- [ ] **Step 4: Test interactions**

- Open and close mobile menu.
- Navigate from menu to a different route and confirm menu closes.
- Change Cardápio to week 5 and back to week 1.
- Change Rotina to Tarde, Ensino Médio and Noite.
- Open each official document and confirm HTTP 200.
- Tab through header, main actions and footer with visible focus.

- [ ] **Step 5: Review the complete pre-flight matrix**

Check `DESIGN.md` and the Taste pre-flight list: no em dash in visible copy, no side stripe, no gradient text, no nested cards, no duplicate CTA intent, no hand-drawn SVG, no hero overflow, no generic equal-card grid, motion justified and reduced-motion supported.

- [ ] **Step 6: Commit final QA fixes**

```bash
git add app tests package.json package-lock.json DESIGN.md .impeccable/design.json
git commit -m "fix: complete EAO accessibility and visual QA"
```

Skip the commit if validation produces no code changes.

---

### Task 8: Publish and Verify Vercel

**Files:** None unless deploy reveals a production-only issue.

- [ ] **Step 1: Push the completed main branch**

Run: `git push origin main`

Expected: GitHub accepts all implementation commits.

- [ ] **Step 2: Wait for Vercel deployment**

Poll `https://site-eao.vercel.app/` until the new homepage marker and shared hero markup are visible.

- [ ] **Step 3: Verify public routes**

Check `/`, `/sobre`, `/ensino`, `/estudantes`, `/rotina`, `/cardapio`, `/documentos`, `/comunidade`, `/noticias` and `/contato` for HTTP 200 and expected titles.

- [ ] **Step 4: Record the release commit**

Run: `git log -1 --oneline` and include the hash in the delivery summary.

---

## Plan Self-Review

- **Spec coverage:** shared system, all ten routes, motion, accessibility, SEO, mobile, QA and deploy are mapped to explicit tasks.
- **Scope:** one cohesive site-wide design system; no independent backend or CMS work mixed in.
- **Type consistency:** `PageHero`, `SectionIntro`, `ActionLink` and `SchoolIcon` signatures remain stable across tasks.
- **No placeholders:** every task names files, commands, expected outcomes and concrete content.
- **Risk controls:** URLs, nav labels, official copy and school assets remain unchanged unless the approved spec explicitly requests visual restructuring.
