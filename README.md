This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Configurazione curriculum e CRM

Copia `.env.example` in `.env.local` e inserisci le credenziali del CRM e di MongoDB Atlas.

1. Crea un cluster gratuito MongoDB Atlas e un utente database con una password forte e univoca.
2. Autorizza nell'IP access list soltanto gli indirizzi del server che ospita il sito. Se il provider
   usa IP dinamici e devi autorizzare `0.0.0.0/0`, proteggi l'accesso con credenziali uniche e con un
   utente limitato al solo database dell'applicazione.
3. Copia la connection string in `MONGODB_URI` e configura `PUBLIC_SITE_URL` con il dominio HTTPS
   pubblico del sito. `MONGODB_URI` Ã¨ un segreto server-side e non deve mai avere il prefisso
   `NEXT_PUBLIC_`.

Il server salva ogni curriculum come documento binario privato nella collection `curricula`. Nel
CRM inserisce in `TK_ALLEGATI` un URL del tipo `/api/curriculum/<token-casuale>`: il token Ã¨
imprevedibile e nel database viene conservato soltanto il suo hash. Se il CRM rifiuta la lead, il
documento appena caricato viene eliminato.

Per impostazione predefinita i curriculum scadono dopo 365 giorni e MongoDB li elimina tramite un
indice TTL. Imposta `MONGODB_CURRICULUM_RETENTION_DAYS=0` per conservarli senza scadenza oppure
scegli un numero diverso di giorni in base alla policy privacy applicabile.

## Deployment dichiarativo su K3s con Argo CD

La directory `k8s/` contiene i manifest Kustomize nel namespace `polo-sito-frontend`. Configurare l'Application Argo CD `polo-sito-frontend` con source Git su questo repository, path `k8s`, revisione desiderata e destinazione al cluster K3s `vpsazfull`, namespace `polo-sito-frontend`. La sincronizzazione si avvia manualmente dalla UI Argo CD. La pipeline non accede al cluster e non richiede `KUBECONFIG`, `ARGOCD_SERVER` o `ARGOCD_AUTH_TOKEN`.

### Prerequisiti infrastrutturali

- Sostituire `REPLACE_WITH_SITE_DOMAIN` in `k8s/ingress.yaml` e `k8s/configmap.yaml` con il dominio assegnato e `REPLACE_WITH_CRM_ENDPOINT` con l'endpoint CRM reale.
- Predisporre il ClusterIssuer cert-manager `letsencrypt-prod` (o adeguare l'annotazione Ingress al nome effettivo). Il DNS del dominio deve puntare al Traefik K3s e le porte HTTP/HTTPS devono raggiungerlo.
- Installare External Secrets Operator con CRD `external-secrets.io/v1` e predisporre il `ClusterSecretStore` `vpsazfull-cluster-secret-store` con accesso OpenBao least-privilege al path `vpsazfull/applications/polo-sito-frontend/env`. In OpenBao aggiungere `MONGODB_URI` e `CRM_LEAD_AUTHORIZATION`.
- Verificare che il MongoDB condiviso sia raggiungibile nel namespace `mongodb`; usare nella URI il servizio DNS interno corretto (ad esempio `<service>.mongodb.svc.cluster.local`) e predisporre database, utente e permessi.
- Creare nel namespace `polo-sito-frontend` l'ImagePullSecret `ghcr-pull-secret` con credenziali GHCR di sola lettura (a meno che il package sia pubblico).
- Consentire ad Argo CD di gestire risorse nel namespace indicato.

Dominio pubblico, endpoint CRM e credenziali non sono definiti nel repository. Sostituire i segnaposto prima della sync. Le probe HTTP usano `/`; la startup probe concede fino a 150 secondi all'avvio.

### Pubblicazione e sync

`.github/workflows/container-publish.yml` parte sui push a `main` o manualmente. Pubblica l'immagine GHCR con tag SHA completo e aggiorna `k8s/deployment.yaml` con quel tag. Abilitare **Settings ? Actions ? General ? Workflow permissions ? Read and write permissions** affinché il workflow possa committare l'aggiornamento. Il nome immagine è `ghcr.io/<owner>/<repo>`; verificare che il cluster possa scaricare il package.

Dopo che il commit col tag aggiornato è presente nella revisione monitorata, aprire la UI Argo CD, selezionare `polo-sito-frontend` e premere **Sync**. La pipeline non avvia la sincronizzazione.

Validazione locale: `kustomize build k8s` dalla root del repository.
You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
