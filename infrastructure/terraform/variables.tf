variable "location" { type = string; default = "Central India" }
variable "resource_group_name" { type = string; default = "rg-ecommerce-devops" }
variable "acr_name" { type = string; description = "Globally unique ACR name, 5-50 alphanumeric characters." }
variable "aks_name" { type = string; default = "aks-ecommerce-dev" }
variable "storage_account_name" { type = string; description = "Globally unique lowercase storage name, 3-24 characters." }
variable "sql_server_name" { type = string; description = "Globally unique SQL server name." }
variable "sql_admin_username" { type = string; default = "sqladminuser" }
variable "sql_admin_password" { type = string; sensitive = true }
variable "environment" { type = string; default = "dev" }
variable "node_count" { type = number; default = 1 }
variable "node_vm_size" { type = string; default = "Standard_D2s_v5" }
