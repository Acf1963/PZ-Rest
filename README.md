# PZ Rest — Pérola do Zango

Aplicação web responsiva em **Português (pt-PT)** para o restaurante português **PZ Rest — Pérola do Zango**, especializado em **Leitão à Bairrada em Forno a Lenha**, localizado em **Zango 2, próximo ao BPC** (`-9.023454, 13.406355`).

- **Telefone & WhatsApp Oficial:** `+244 937 455 920`
- **Coordenadas:** `-9.023454, 13.406355`
- **Stack:** Vite + React + TypeScript + Tailwind CSS v4

---

## 1. Executar Localmente

Certifique-se de que tem o **Node.js 20+** instalado:

```bash
npm install
npm run dev
```

A aplicação ficará disponível em `http://localhost:3000`.

Para validar TypeScript e gerar a build de produção:

```bash
npm run lint
npm run build
```

---

## 2. Substituir Fotografias, Preços e Ementa

Toda a ementa, carta de bebidas, preços (`00.000 Kz`), contactos e referências de imagem estão centralizados em:

- `src/data/menuData.ts`

### Como trocar os placeholders por fotografias reais:
1. Coloque as fotografias reais do restaurante em `public/images/` (por exemplo, `public/images/leitao-individual.jpg`).
2. Mantenha preferencialmente as proporções recomendadas:
   - **Hero:** `16:9`
   - **Forno, Pratos, Bebidas e Galeria:** `4:3`
3. Atualize o campo `imageSrc` correspondente em `src/data/menuData.ts` (por exemplo: `imageSrc: '/images/leitao-individual.jpg'`).
4. O logótipo oficial encontra-se em `public/assets/aistudio/PZ_lg_01_8b71fbc9.png` e é referenciado via `RESTAURANT_INFO.logoSrc`.

---

## 3. Publicar no GitHub

```bash
git init
git add .
git commit -m "feat: website responsivo PZ Rest Pérola do Zango"
git branch -M main
git remote add origin https://github.com/<seu-utilizador>/<seu-repositorio>.git
git push -u origin main
```

---

## 4. Publicar no GitHub Pages (`https://<utilizador>.github.io/<repositorio>/`)

O projeto já inclui o workflow `.github/workflows/deploy.yml` para compilar e publicar automaticamente a pasta `dist` no GitHub Pages:

1. Envie o código para o ramo `main` no GitHub.
2. No repositório do GitHub, aceda a **Settings → Pages**.
3. Em **Build and deployment → Source**, selecione **GitHub Actions**.
4. Aguarde a conclusão do workflow em **Actions** e aceda ao endereço gerado (ex.: `https://acf1963.github.io/PZ-Rest/`).

---

## 5. Deploy na Vercel

1. Aceda a [vercel.com](https://vercel.com) e importe o repositório do **GitHub**.
2. A Vercel deteta automaticamente o projeto **Vite**:
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
3. Clique em **Deploy**. Não são necessárias variáveis de ambiente obrigatórias para o funcionamento do site estático.
