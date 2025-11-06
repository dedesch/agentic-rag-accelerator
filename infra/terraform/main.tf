# Placeholder: VPC, S3 buckets, OpenSearch Serverless, DynamoDB, IAM roles
# Fill in modules or resources as you progress.

locals { name = var.project }

# Example S3 bucket (docs)
resource "aws_s3_bucket" "docs" {
  bucket = "${local.name}-docs"
  tags   = var.tags
}
