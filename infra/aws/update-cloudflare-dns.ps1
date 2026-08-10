# Update Cloudflare DNS for avidrealtypartners.com → AWS CloudFront
# Usage:
#   $env:CLOUDFLARE_API_TOKEN = "your-token-with-Zone-DNS-Edit"
#   .\update-cloudflare-dns.ps1

$ErrorActionPreference = 'Stop'
$Token = $env:CLOUDFLARE_API_TOKEN
if (-not $Token) {
  Write-Host 'Set CLOUDFLARE_API_TOKEN first (Zone → DNS → Edit).' -ForegroundColor Yellow
  Write-Host 'Create at: https://dash.cloudflare.com/profile/api-tokens'
  exit 1
}

$ZoneName = 'avidrealtypartners.com'
$CfTarget = 'd3x0lr2nj2q78.cloudfront.net'
$Headers = @{
  Authorization  = "Bearer $Token"
  'Content-Type' = 'application/json'
}

function Invoke-Cf($Method, $Path, $Body = $null) {
  $params = @{
    Method  = $Method
    Uri     = "https://api.cloudflare.com/client/v4$PATH"
    Headers = $Headers
  }
  if ($null -ne $Body) {
    $params.Body = ($Body | ConvertTo-Json -Depth 8 -Compress)
  }
  return Invoke-RestMethod @params
}

$zoneResp = Invoke-Cf GET "/zones?name=$ZoneName"
$zoneId = $zoneResp.result[0].id
if (-not $zoneId) { throw "Zone not found: $ZoneName" }
Write-Host "Zone ID: $zoneId"

function Upsert-Cname($Name, $Content, $Proxied = $false) {
  $list = Invoke-Cf GET "/zones/$zoneId/dns_records?type=CNAME&name=$Name"
  $existing = $list.result | Select-Object -First 1
  $payload = @{
    type    = 'CNAME'
    name    = $Name
    content = $Content
    ttl     = 1
    proxied = $Proxied
  }
  if ($existing) {
    Write-Host "Updating CNAME $Name → $Content (proxied=$Proxied)"
    Invoke-Cf PUT "/zones/$zoneId/dns_records/$($existing.id)" $payload | Out-Null
  } else {
    Write-Host "Creating CNAME $Name → $Content (proxied=$Proxied)"
    Invoke-Cf POST "/zones/$zoneId/dns_records" $payload | Out-Null
  }
}

function Delete-Records($Type, $Name) {
  $list = Invoke-Cf GET "/zones/$zoneId/dns_records?type=$Type&name=$Name"
  foreach ($r in $list.result) {
    Write-Host "Deleting $($r.type) $($r.name) ($($r.content))"
    Invoke-Cf DELETE "/zones/$zoneId/dns_records/$($r.id)" | Out-Null
  }
}

# Remove GoDaddy/old hosting A/AAAA at apex + www
Delete-Records 'A' $ZoneName
Delete-Records 'AAAA' $ZoneName
Delete-Records 'A' "www.$ZoneName"
Delete-Records 'AAAA' "www.$ZoneName"
Delete-Records 'CNAME' $ZoneName
Delete-Records 'CNAME' "www.$ZoneName"

# Point to CloudFront (DNS only / grey cloud — required for ACM + CloudFront cert)
Upsert-Cname $ZoneName $CfTarget $false
Upsert-Cname "www.$ZoneName" $CfTarget $false

# ACM validation CNAMEs
Upsert-Cname '_4c71a22b58fe2d590fa11d1b59a06a95.avidrealtypartners.com' '_8936964c249a615fe869aec2016020ec.jkddzztszm.acm-validations.aws' $false
Upsert-Cname '_06f6e6f98d8c9f057e98c7b1f4c3fbac.www.avidrealtypartners.com' '_0763dabe22f07f7cf61a0fa58e4b9634.jkddzztszm.acm-validations.aws' $false

Write-Host ''
Write-Host 'DNS updated. Waiting briefly for ACM...' -ForegroundColor Green
Write-Host 'CloudFront target:' $CfTarget
