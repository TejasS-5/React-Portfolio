<div align="center">

# Tejas V Sontakke | Portfolio

**Aspiring Cloud & DevOps Engineer, learning by building**

`React 18` · `Vite 6` · `Tailwind CSS 3` · `AWS S3` · `GitHub Actions`

</div>

## ✨ Features

- ☁️ Cloud theme with day and night skies
- 🧊 Draggable 3D skill sphere and tilting cards
- 🚀 Simulated deployment pipeline
- ⌨️ Quick jump menu (`Ctrl + K` / `Cmd + K`)
- 🗂️ Project filters and a 30-second summary with contact download
- 📱 Responsive layout, no backend needed

## ⚡ Quick start

Needs Node.js 22.

```bash
npm install
npm run dev       # local development
npm run build     # production files in dist/
npm run preview   # test the production build
```

## 📁 Structure

```text
.
├── .github/workflows/deploy.yml   # CI/CD to AWS S3
├── public/                        # logo and favicon
├── src/
│   ├── App.jsx                    # page sections
│   ├── components.jsx             # interactive components
│   ├── data.js                    # projects and skills
│   ├── index.css                  # theme and styles
│   └── main.jsx                   # entry point
├── index.html
├── tailwind.config.js
└── vite.config.js
```

## 🔄 Deployment pipeline

```mermaid
flowchart LR
  A[Push to main] --> B[GitHub Actions]
  B --> C[npm ci and build]
  C --> D[Assume AWS role with OIDC]
  D --> E[Sync dist to S3]
  E --> F[Live website]
```

## 📶 Deployment level

| Level | Stage | Status |
|---|---|---|
| 1 | Local development and production build | ✅ Done |
| 2 | GitHub Actions workflow written | ✅ Done |
| 3 | S3 bucket and IAM role configured | ⬜ To do |
| 4 | First automated deployment | ⬜ To do |
| 5 | HTTPS and CDN with CloudFront | ⬜ Planned |

## 🛠️ AWS setup

1. Create an S3 bucket, enable static website hosting and allow public read of its objects.
2. In IAM, add the OIDC provider `token.actions.githubusercontent.com` with audience `sts.amazonaws.com`.
3. Create a role limited to this repo's `main` branch, with `s3:ListBucket` on the bucket and `s3:PutObject` and `s3:DeleteObject` on its objects.
4. In **Settings → Secrets and variables → Actions**, add the secret `AWS_ROLE_ARN` and the variables `AWS_REGION` and `S3_BUCKET`.
5. Push to `main`. The deploy job is skipped until `S3_BUCKET` is set.

> S3 website endpoints serve HTTP only. Use CloudFront for HTTPS.

## 📬 Contact

[Email](mailto:sontakketejas5@gmail.com) · [GitHub](https://github.com/TejasS-5) · [LinkedIn](https://www.linkedin.com/in/tejas-sontakke-775306423)
