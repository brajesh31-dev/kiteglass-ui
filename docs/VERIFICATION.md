# Local verification

Run `npm ci --ignore-scripts`, `npm test`, `npm run build`, `npm run test:packages`, and `npm run test:browser`. Put a working Chromium executable in `CHROME_PATH` if required. Offline tests cover three installer tarballs and an umbrella. Chromium smoke tests cover all routes and motion preferences, not other engines or assistive technology.
