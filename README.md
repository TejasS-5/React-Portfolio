# Portfolio (React, Vite, Tailwind CSS)

Run: `npm install`, then `npm run dev`.

## Deploy to AWS S3
1. Create an S3 bucket and enable static website hosting with public read access (or serve it through CloudFront).
2. In AWS IAM, add GitHub as an OIDC identity provider and create a role that this repo can assume, allowed to list, write and delete objects in the bucket.
3. In the GitHub repo settings, add the secret `AWS_ROLE_ARN` and the variables `AWS_REGION` and `S3_BUCKET`.
4. Push to `main`. The workflow stays skipped until `S3_BUCKET` is set.
