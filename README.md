<<<<<<< HEAD
# Ecommerce-Microservices-Platform
Tetst Project
=======
# E-Commerce Microservices Platform (Starter)

A learning/portfolio project with React frontend, ASP.NET Core Product API, Docker, Terraform, AKS, ACR, and Azure DevOps pipelines.

## Architecture
- React/Vite frontend (`frontend/ecommerce-ui`)
- ASP.NET Core Product API (`services/product-service`)
- Docker images pushed to Azure Container Registry
- AKS deployments and Kubernetes Services
- Terraform-managed Azure infrastructure
- Azure DevOps CI/CD

The Product API currently uses an in-memory catalog so the first deployment is straightforward. Data resets when the API pod restarts. Azure SQL integration is a next milestone.

## Prerequisites
- Azure subscription
- Azure CLI, Docker, Terraform, kubectl, Git
- Node.js LTS
- .NET 10 SDK
- Azure DevOps project and repo

## Run locally
### Product API
```bash
cd services/product-service
dotnet run
```
Swagger is available at the URL printed by `dotnet run`. API endpoints:
- `GET /api/products`
- `GET /api/products/{id}`
- `GET /health`

### Frontend
```bash
cd frontend/ecommerce-ui
npm install
npm run dev
```
Frontend defaults to `http://localhost:5001` for API calls. Set `VITE_PRODUCT_API_URL` if your API uses a different URL.

## Run with Docker Compose
From repository root:
```bash
docker compose up --build
```
Frontend: http://localhost:8080
API: http://localhost:5001/api/products

## Azure infrastructure with Terraform
1. Authenticate: `az login`
2. Select subscription: `az account set --subscription <SUBSCRIPTION_ID>`
3. Copy `infrastructure/terraform/terraform.tfvars.example` to `terraform.tfvars` and edit globally unique names/password.
4. For a learning project, local state is used by default. Configure a remote backend before team/production use.
5. Run:
```bash
cd infrastructure/terraform
terraform init
terraform fmt -recursive
terraform validate
terraform plan
terraform apply
```
6. Retrieve outputs:
```bash
terraform output
```

Terraform provisions a Resource Group, VNet/subnet, ACR, AKS, Storage Account/container, and Azure SQL Server/database. It does not configure private endpoints or a production-grade network/security posture. Review all plans and costs.

## Build and push images
```bash
az acr login --name <ACR_NAME>
ACR_LOGIN_SERVER=$(az acr show -n <ACR_NAME> --query loginServer -o tsv)
docker build -t "$ACR_LOGIN_SERVER/product-service:dev" services/product-service
docker build -t "$ACR_LOGIN_SERVER/ecommerce-ui:dev" frontend/ecommerce-ui
docker push "$ACR_LOGIN_SERVER/product-service:dev"
docker push "$ACR_LOGIN_SERVER/ecommerce-ui:dev"
```

## AKS deployment
```bash
az aks get-credentials -g <RESOURCE_GROUP> -n <AKS_NAME> --overwrite-existing
kubectl apply -f kubernetes/namespace.yaml
```
Update the image fields in the deployments (or pipeline image variables) to your ACR login server and tag, then:
```bash
kubectl apply -f kubernetes/
kubectl get pods,svc,ingress -n ecommerce-dev
```
Ingress controller must be installed separately. See `kubernetes/ingress/README.md`.

## Azure DevOps
Create service connections:
- `AzureRM-Connection`: Azure Resource Manager service connection with appropriate scope/permissions.
- `ACR-Connection`: Docker Registry service connection for ACR.
- `AKS-Connection`: Kubernetes service connection for the target cluster.

Import this repository into Azure Repos or connect it to Azure DevOps, then create pipelines from:
- `pipelines/ci.yml`
- `pipelines/cd.yml`

Review/edit service connection names, registry name, namespace, and environment settings before running.

## Cleanup
If Terraform created the resources:
```bash
cd infrastructure/terraform
terraform destroy
```
Do not delete Terraform state before confirming all managed resources are removed.
>>>>>>> c8afef3 (Ecommerce-Microservices-Platform)
