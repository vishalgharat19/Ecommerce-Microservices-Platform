# Ingress

Ingress requires a controller to be installed in the AKS cluster. This starter uses the `nginx` IngressClass as an example; verify controller lifecycle/support and AKS guidance for your cluster before installation.

The frontend nginx config proxies `/api/` to the Kubernetes Product Service. The ingress can route all traffic to the frontend service.

After controller installation, apply `ingress.yaml` and check:
```bash
kubectl get ingress -n ecommerce-dev
```
