#!/usr/bin/env bash
# Deploy AvidRealty static site to S3 + CloudFront
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
STACK_NAME="${STACK_NAME:-avidrealtypartners-site}"
REGION="${AWS_REGION:-us-east-1}"
WEBSITE_DIR="$ROOT/website"
TEMPLATE="$ROOT/infra/aws/cloudformation.yml"

echo "==> Building site (root domain BASE_PATH=/)"
(
  cd "$WEBSITE_DIR"
  npm ci
  npm run build
)

echo "==> Deploying CloudFormation stack: $STACK_NAME"
aws cloudformation deploy \
  --region "$REGION" \
  --stack-name "$STACK_NAME" \
  --template-file "$TEMPLATE" \
  --capabilities CAPABILITY_NAMED_IAM \
  --parameter-overrides \
    DomainName=avidrealtypartners.com \
    WwwDomainName=www.avidrealtypartners.com \
    ProjectName=avidrealtypartners \
  --no-fail-on-empty-changeset

BUCKET=$(aws cloudformation describe-stacks --region "$REGION" --stack-name "$STACK_NAME" \
  --query "Stacks[0].Outputs[?OutputKey=='BucketName'].OutputValue" --output text)
DIST_ID=$(aws cloudformation describe-stacks --region "$REGION" --stack-name "$STACK_NAME" \
  --query "Stacks[0].Outputs[?OutputKey=='DistributionId'].OutputValue" --output text)
CF_DOMAIN=$(aws cloudformation describe-stacks --region "$REGION" --stack-name "$STACK_NAME" \
  --query "Stacks[0].Outputs[?OutputKey=='DistributionDomainName'].OutputValue" --output text)

echo "==> Syncing dist/ → s3://$BUCKET"
aws s3 sync "$WEBSITE_DIR/dist/" "s3://$BUCKET/" \
  --delete \
  --cache-control "public,max-age=31536000,immutable" \
  --exclude "index.html" \
  --exclude "404.html"

aws s3 cp "$WEBSITE_DIR/dist/index.html" "s3://$BUCKET/index.html" \
  --cache-control "public,max-age=0,must-revalidate" \
  --content-type "text/html"

if [[ -f "$WEBSITE_DIR/dist/404.html" ]]; then
  aws s3 cp "$WEBSITE_DIR/dist/404.html" "s3://$BUCKET/404.html" \
    --cache-control "public,max-age=0,must-revalidate" \
    --content-type "text/html"
fi

echo "==> Invalidating CloudFront cache"
aws cloudfront create-invalidation --distribution-id "$DIST_ID" --paths "/*" >/dev/null

echo ""
echo "Deployed."
echo "  CloudFront: https://$CF_DOMAIN"
echo "  Bucket:     $BUCKET"
echo "  Dist ID:    $DIST_ID"
echo ""
echo "Next: add Cloudflare DNS (see infra/aws/CLOUDFLARE-DNS.md)"
