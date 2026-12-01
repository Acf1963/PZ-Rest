# Prompt — Google AI Studio (Código Responsivo para GitHub e Vercel)

Build a complete, responsive web application in **Portuguese (pt-PT)** based on the screens and layout structure generated in **Google Stitch** for a Portuguese restaurant specializing in **"Leitão à Bairrada"** roasted in a wood-fired oven (*forno a lenha*), located in **Zango 2 near BPC** (coordinates: `-9.023454, 13.406355`), with official phone and WhatsApp contact **`+244 937 455 920`**.

The project must be organized cleanly so it can be pushed directly to a **GitHub** repository and deployed seamlessly on **Vercel** with zero build errors.

## 1. Visual & Brand Fidelity (From Stitch + Attached Logo)
- Recreate the layout hierarchy, spacing, typography pairing, and color palette from the attached Stitch frames and restaurant logo.
- Ensure seamless adaptation across **Smartphone** (`375px–430px`) and **PC** (`1280px–1440px`) viewports:
  - **Mobile:** single-column flow, collapsible navigation menu, category filter pills for the menu, thumb-friendly buttons, and a quick WhatsApp action button (`+244 937 455 920`).
  - **Desktop:** sticky header, multi-column grids, and side-by-side layouts for craft story, menu/drinks, and location/reservations.

## 2. Placeholder Media & Easy Future Replacement
- Use clean placeholder images/frames with consistent aspect ratios (e.g., `16:9` or `4:3`) for the hero, wood-fired oven, dishes, drinks, and gallery slots so real restaurant photos can be swapped in easily later without breaking layout proportions.
- Centralize menu items, drink items, prices (`00.000 Kz`), and image slots in a clean data file/module (e.g., `src/data/menuData.ts`) so updating dishes, prices, or photos later requires minimal edits.

## 3. Integrated Menu & Drinks (Simulated Content)
Include filterable/tabbed sections in Portuguese with prices in Kwanzas (`00.000 Kz`):
- **Leitão à Bairrada em Forno a Lenha** *(served with batata frita caseira às rodelas, salada mista fresca e rodelas de laranja)*:
  - Dose Individual (`00.000 Kz`)
  - Meia Dose (2 Pessoas) (`00.000 Kz`)
  - Dose para Família (4 Pessoas) (`00.000 Kz`)
  - Leitão Inteiro (Sob Encomenda) — via WhatsApp `+244 937 455 920` (`00.000 Kz`)
- **Entradas & Petiscos:** Pão Caseiro Quente, Azeitonas Temperadas da Casa, Chouriço Tradicional Assado, Rissóis de Leitão ou Marisco, Croquetes de Carne (all `00.000 Kz`).
- **Outros Pratos Tradicionais:** Frango Assado no Forno / Brasa, Costelinha / Entremeada Grelhada, Prato do Dia (all `00.000 Kz`).
- **Sobremesas:** Pudim de Ovos Caseiro, Mousse de Chocolate, Salada de Fruta Fresca (all `00.000 Kz`).
- **Espumantes & Vinhos:** Espumante Bruto / Meio-Seco (Garrafa), Espumante a Copo, Vinho Tinto Português (Garrafa / Copo), Vinho Branco Português (Garrafa / Copo), Vinho Rosé (Garrafa / Copo) (all `00.000 Kz`).
- **Cervejas & Sangrias:** Cerveja Nacional (Garrafa / Lata), Cerveja Importada (Garrafa), Sangria da Casa (Jarro / Copo) (all `00.000 Kz`).
- **Águas, Sumos & Cafetaria:** Água Mineral (Sem Gás / Com Gás), Refrigerantes (Latas / Garrafas), Sumos Naturais da Casa, Café Expresso / Bica (all `00.000 Kz`).

## 4. Location, Map & WhatsApp Reservations (`+244 937 455 920`)
- Include the location section referencing **`Zango 2, próximo ao BPC`** and coordinates **`-9.023454, 13.406355`**, with an embedded interactive map view or Google Maps link centered on `-9.023454,13.406355` and clear copyable/clickable coordinates.
- Build a reservation / whole-pig pre-order form (`Reservar Mesa / Encomendar Leitão`) with fields for `Nome`, `Telefone/WhatsApp`, `Data`, `Hora`, `Número de Pessoas`, and `Observações` that formats a pre-filled Portuguese WhatsApp message to `https://wa.me/244937455920` when submitted, plus direct click-to-call (`tel:+244937455920`) and WhatsApp buttons.

## 5. GitHub & Vercel Readiness
- Use standard modern web tooling (**Vite + React + TypeScript + Tailwind CSS**) with a clean `README.md` explaining how to run locally, replace placeholder photos/menu data, push to **GitHub**, and deploy on **Vercel**.
- Ensure proper asset paths (relative/root-safe paths), SEO meta tags in Portuguese, Open Graph metadata, and a clean `.gitignore` so deployment to Vercel succeeds on the first try.
