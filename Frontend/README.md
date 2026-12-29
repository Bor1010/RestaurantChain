# Frontend

The React application uses the Vite development server. When `VITE_API_BASE_URL`
is not set, requests use relative `/api` URLs. In development, Vite proxies them
to `http://localhost:5007`.

For a frontend hosted separately from the API, set `VITE_API_BASE_URL` to the
API's HTTPS origin before building, for example:

```powershell
$env:VITE_API_BASE_URL = 'https://example.azurewebsites.net'
npm run build
```

Use the App Service's actual URL without `/api` or a trailing path. Vite embeds
this value in the generated browser code, so it must not contain credentials or
secrets. Changing the variable requires rebuilding and redeploying the frontend.
If the variable is omitted, the deployment must route `/api` to the API on the
same origin.

For Azure Static Web Apps using GitHub Actions, create a repository variable named
`VITE_API_BASE_URL` under **Settings > Secrets and variables > Actions >
Variables**. In the workflow's **Build And Deploy** step, add:

```yaml
env:
  VITE_API_BASE_URL: ${{ vars.VITE_API_BASE_URL }}
```

Place `env` at the same indentation level as `uses` and `with`. Use `Frontend`
as `app_location`, leave `api_location` empty, and use `dist` as
`output_location`.

For a separate frontend origin, add the Static Web App's exact HTTPS origin to
the API App Service's CORS allowed origins under **API > CORS**. Add preview
origins separately if needed. CORS is not authentication; protect the API
independently before using real customer data.
