# Visa Requirements Checker

A simple web app that tells travelers what visa they need for a destination.
Check one country pair, or browse every destination for a passport with
filters and sorting. Plain HTML, CSS and JavaScript - no framework, no
build step. Data comes from the [Visa Requirement API](https://rapidapi.com/travel-buddy-travel-buddy-default/api/visa-requirement)
on RapidAPI.

Live at: https://umaureen.tech

Demo Video :https://www.youtube.com/watch?v=P2UDeNrMU0Y

## Features

- Check a specific "from" / "to" country pair and see the full visa rules,
  passport info, and any registration requirements.
- Browse all destinations for a passport, with filters, sorting, a stats
  summary, grid/list view, and pagination.
- Click a destination card for full detail in a popup.
- Loading and error states, with a Retry button.

## Get a RapidAPI key

1. Make a free account at [rapidapi.com](https://rapidapi.com).
2. Search **"Visa Requirement"** (by Travel Buddy) and subscribe to the
   free plan.
3. Copy your key from the API's "Endpoints" tab.

## Run it locally

1. Clone the repo.
2. Create a file called `api-key.js` in the project folder (it's
   gitignored, so it stays off GitHub):
   ```js
   const API_KEY = "your-rapidapi-key-here";
   ```
3. Serve the folder with any static server:
   ```bash
   npx serve .
   ```
4. Open the URL it prints.

If the key is missing, the app shows a warning banner instead of failing
silently.

## Files

```
index.html      page markup
styles.css      styles
script.js       app logic (country list, API calls, rendering)
config.js       loads API_KEY into window.CONFIG
api-key.js      your real key (gitignored)
.env.example    reference for the two config values
deploy.sh       copies the site to both web servers
```

## Deployment

Two web servers (`web-01`, `web-02`) run nginx and serve the static
files. A load balancer (`lb-01`) runs HAProxy in front of them.

To push a new version of the site:
```bash
./deploy.sh
```
(edit the `SSH_USER`/`SSH_KEY` variables at the top first if needed)

HAProxy config on `lb-01` - round-robins between both servers and
redirects HTTP to HTTPS:
```
frontend http_front
    bind *:80
    http-request redirect scheme https code 301 unless { ssl_fc }
    default_backend web_servers

frontend https_front
    bind *:443 ssl crt /etc/haproxy/certs/umaureen.tech.pem
    default_backend web_servers

backend web_servers
    balance roundrobin
    server web01 44.204.20.63:80 check
    server web02 3.86.249.234:80 check
```

`umaureen.tech`, `www`, and the bare domain all point to `lb-01`, so
every visit lands on the load balancer and gets sent to whichever web
server is healthy. HTTPS uses a free Let's Encrypt certificate, renewed
automatically.

## Issues we ran into

- **Hidden popups still blocked clicks.** A few elements set
  `display: flex` in CSS, which overrides the browser's default
  `[hidden] { display: none }`. Fixed by adding
  `[hidden] { display: none !important; }` to `styles.css`.
- **API response shape wasn't obvious from the docs.** We called the
  real endpoints first to see the actual JSON, then wrote the code to
  match it exactly.
- **Deploying via PowerShell tripped on two things:** its `curl` alias
  doesn't behave like real curl, and it can't run `.sh` scripts directly.
  Using Git Bash instead fixed both.
- **Certbot couldn't get a certificate at first** because HAProxy was
  still holding port 80. Stopping HAProxy right before requesting the
  certificate, then starting it again after, fixed it.

## Credits

- Visa and country data: [Visa Requirement API](https://rapidapi.com/travel-buddy-travel-buddy-default/api/visa-requirement) by Travel Buddy, via RapidAPI.
- Icons: [Font Awesome 6](https://fontawesome.com) via cdnjs.
