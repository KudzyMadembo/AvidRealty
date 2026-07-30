# Move avidrealtypartners.com off GoDaddy hosting → AWS CloudFront

## Important findings

| Item | Status |
|------|--------|
| GoDaddy domain status | `PENDING_TRANSFER_OUT` (leaving GoDaddy) |
| DNS nameservers | **Cloudflare** (`kyrie` / `meilani`) — not GoDaddy |
| GoDaddy DNS API | Unavailable (404) while NS are Cloudflare |
| AWS site | Live: https://d3x0lr2nj2q78.cloudfront.net/ |
| ACM cert | Waiting on DNS validation CNAMEs |

**You must edit DNS in Cloudflare** (the account that owns this zone), not GoDaddy Hosting / GoDaddy DNS.

Cloudflare zone: https://dash.cloudflare.com/8e4a67f0640e7aad1c92405ba7acbc0d/64d1b80adef07f71bc4d8f03b6ce3517/dns/records

## Records to set (Proxy = DNS only / grey cloud)

### Delete first
Any existing **A / AAAA / CNAME** on `@` and `www` that point at old GoDaddy/hosting IPs.

### Add

| Type | Name | Content | Proxy |
|------|------|---------|-------|
| CNAME | `@` | `d3x0lr2nj2q78.cloudfront.net` | DNS only |
| CNAME | `www` | `d3x0lr2nj2q78.cloudfront.net` | DNS only |
| CNAME | `_4c71a22b58fe2d590fa11d1b59a06a95` | `_8936964c249a615fe869aec2016020ec.jkddzztszm.acm-validations.aws` | DNS only |
| CNAME | `_06f6e6f98d8c9f057e98c7b1f4c3fbac.www` | `_0763dabe22f07f7cf61a0fa58e4b9634.jkddzztszm.acm-validations.aws` | DNS only |

## Or paste an API token and I’ll apply it

1. https://dash.cloudflare.com/profile/api-tokens → **Create Token**
2. Template: **Edit zone DNS**
3. Zone Resources: include `avidrealtypartners.com`
4. Paste the token here (or set `$env:CLOUDFLARE_API_TOKEN`) and say **run dns**

Then I’ll run `infra/aws/update-cloudflare-dns.ps1`, wait for ACM **ISSUED**, and attach the custom domain to CloudFront.
