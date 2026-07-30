# AWS static hosting — Avid Realty Partners

## Architecture (cheapest production-grade AWS)

```
Browser → Cloudflare DNS (grey cloud) → CloudFront (HTTPS, TLS 1.2+, security headers)
                                              ↓ OAC
                                         Private S3 bucket (encrypted, no public access)
```

| Service | Why |
|---------|-----|
| **S3** | Cheapest object storage for static files (~$0.023/GB-mo) |
| **CloudFront PriceClass_100** | Cheapest CDN tier (NA/EU edges) |
| **ACM** | Free public TLS cert for `avidrealtypartners.com` + `www` |
| **OAC** | CloudFront-only access to S3 (no public bucket) |

**Estimated cost:** typically **$1–5/month** for a brochure site (often under $1 if traffic is low). No EC2.

## Security defaults included

- Private S3 + block public access
- SSE-S3 encryption + deny non-TLS
- CloudFront OAC (sigv4)
- HTTPS redirect, TLS 1.2_2021 minimum
- HSTS, X-Frame-Options DENY, nosniff, Referrer-Policy, Permissions-Policy
- SPA fallback: 403/404 → `index.html`
- Versioning + noncurrent expire 30d

## Prerequisites

1. AWS account with **payment method** and S3/CloudFront activated  
   (open S3 console once: https://console.aws.amazon.com/s3/)
2. AWS CLI logged in (`aws sts get-caller-identity`)
3. Domain DNS at Cloudflare: `avidrealtypartners.com`

## Deploy

```powershell
cd infra/aws
.\deploy.ps1
```

Then follow [CLOUDFLARE-DNS.md](./CLOUDFLARE-DNS.md) for DNS + ACM validation CNAMEs.

## Enable MFA on root (required)

Your root account currently has **MFA disabled**. Enable it now:

https://us-east-1.console.aws.amazon.com/iam/home#/security_credentials

Do not leave production billing on a root user without MFA.
