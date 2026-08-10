# Deploy AvidRealty static site to S3 + CloudFront (Windows PowerShell)
$ErrorActionPreference = 'Stop'

$Root = Resolve-Path (Join-Path $PSScriptRoot '../..')
$StackName = if ($env:STACK_NAME) { $env:STACK_NAME } else { 'avidrealtypartners-site' }
$Region = if ($env:AWS_REGION) { $env:AWS_REGION } else { 'us-east-1' }
$WebsiteDir = Join-Path $Root 'website'
$Template = Join-Path $Root 'infra/aws/cloudformation.yml'

Write-Host '==> Checking AWS S3 access...'
try {
  aws s3 ls --region $Region | Out-Null
} catch {
  Write-Host ''
  Write-Host 'AWS account is NOT activated for S3 yet.' -ForegroundColor Yellow
  Write-Host '1. Open https://console.aws.amazon.com/billing/home#/paymentmethods'
  Write-Host '2. Confirm a valid payment method is on file'
  Write-Host '3. Open https://console.aws.amazon.com/s3/ to activate S3'
  Write-Host '4. Wait 5-15 minutes, then re-run this script'
  exit 1
}

Write-Host '==> Building site (BASE_PATH=/)'
Push-Location $WebsiteDir
npm ci
npm run build
Pop-Location

Write-Host "==> Deploying CloudFormation stack: $StackName"
aws cloudformation deploy `
  --region $Region `
  --stack-name $StackName `
  --template-file $Template `
  --capabilities CAPABILITY_NAMED_IAM `
  --parameter-overrides `
    DomainName=avidrealtypartners.com `
    WwwDomainName=www.avidrealtypartners.com `
    ProjectName=avidrealtypartners `
  --no-fail-on-empty-changeset

$Bucket = aws cloudformation describe-stacks --region $Region --stack-name $StackName `
  --query "Stacks[0].Outputs[?OutputKey=='BucketName'].OutputValue" --output text
$DistId = aws cloudformation describe-stacks --region $Region --stack-name $StackName `
  --query "Stacks[0].Outputs[?OutputKey=='DistributionId'].OutputValue" --output text
$CfDomain = aws cloudformation describe-stacks --region $Region --stack-name $StackName `
  --query "Stacks[0].Outputs[?OutputKey=='DistributionDomainName'].OutputValue" --output text

Write-Host "==> Syncing dist/ → s3://$Bucket"
aws s3 sync "$WebsiteDir/dist/" "s3://$Bucket/" `
  --delete `
  --cache-control 'public,max-age=31536000,immutable' `
  --exclude 'index.html' `
  --exclude '404.html'

aws s3 cp "$WebsiteDir/dist/index.html" "s3://$Bucket/index.html" `
  --cache-control 'public,max-age=0,must-revalidate' `
  --content-type 'text/html'

if (Test-Path "$WebsiteDir/dist/404.html") {
  aws s3 cp "$WebsiteDir/dist/404.html" "s3://$Bucket/404.html" `
    --cache-control 'public,max-age=0,must-revalidate' `
    --content-type 'text/html'
}

Write-Host '==> Invalidating CloudFront'
aws cloudfront create-invalidation --distribution-id $DistId --paths '/*' | Out-Null

Write-Host ''
Write-Host 'Deployed.' -ForegroundColor Green
Write-Host "  CloudFront: https://$CfDomain"
Write-Host "  Bucket:     $Bucket"
Write-Host "  Dist ID:    $DistId"
Write-Host ''
Write-Host 'Next: configure Cloudflare DNS — see infra/aws/CLOUDFLARE-DNS.md'
Write-Host "CNAME @ and www → $CfDomain (DNS only / grey cloud)"
