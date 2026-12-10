# ProdHub Architecture

## High-Level Architecture (Stage 1: Modular Monolith)

```text
[Browser: Angular SPA (prodhub-ui)]
        |  (HTTPS)
        v
[Azure Static Web Apps]  (hosts Angular)
        |
        v  (REST API calls)
[ASP.NET Core API on Azure App Service (prodhub-api)]
  ├── Modules: Catalog, Pricing, Media, Workflow, Audit
  ├── Clean Architecture: Api -> Application -> Domain <- Infrastructure
        |                |
        |                +--> [Azure Blob Storage] (Product images, CSVs)
        v
[Azure SQL Database] (Main relational data)
```

## Why Modular Monolith First (and not Microservices)?
- **Small initial load:** ~100 req/sec peak does not justify microservices overhead.
- **Simpler & faster:** One deployable `.NET` solution with clean internal modules (`Catalog`, `Media`, `Workflow`, `Audit`) is easy to build, test, debug, and deploy.
- **Future-ready:** Any module (e.g., Bulk Import) can be extracted into a separate service later if scaling demands it.