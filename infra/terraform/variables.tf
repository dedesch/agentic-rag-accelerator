variable "project" { default = "oddparrot-agentic-rag" }
variable "region"  { default = "eu-central-1" }
variable "tags"    { type = map(string), default = { "project" = "oddparrot-agentic-rag" } }
