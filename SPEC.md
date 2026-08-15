# User
- Travelers

# Problem
- The users should be able to compare exactly 2 countries side by side.

# Core User Flow
- The user enters the site, and two dropdown appear, where they can select exactly which country they want to compare side by side with a dropdown menu.
- The countries they can select for now are listed below. They can't search for anything — they can only select the countries provided by us:
  1. United Kingdom
  2. Turkey
  3. Kosovo
  4. Burkina Faso
  5. Somalia
- The app connects to the countries.dev API and gets the necessary information, which is specified in the Data and API section below.
- It displays it in a very compact, easy-to-digest way.
- After the comparison is done, the user can click a button called "Reset" which clears the board so they can continue comparing more countries.

# In Scope
- Two clear result cards comparing the countries.
- There are only 2 input boxes, and the dropdown menu with the countries specified shows on both of them when clicked.
- Show: name, alpha2Code, alpha3Code, calling code, capital, region, subregion, population, demonym, timezone, surface area, borders, native name, currency (name, symbol, and code), language name, flag, a clickable Google Maps link, and population density.

# Out of Scope
- No comparing more than 2 countries.
- No free-text country search.
- No random countries — only the ones specified above show up.
- No login or paywalls; the site is completely free to use.
- No database.

# Data and API
Base endpoints:
- https://countries.dev/alpha/GB?full=true
- https://countries.dev/alpha/TR?full=true
- https://countries.dev/alpha/XK?full=true
- https://countries.dev/alpha/BF?full=true
- https://countries.dev/alpha/SO?full=true

When the user selects two countries and clicks "Compare," the app must make one API request for each selected country:

`GET https://countries.dev/alpha/{selectedCountryCode}?full=true`

For example, when the user compares the United Kingdom and Turkey, the app requests:
- GET https://countries.dev/alpha/GB?full=true
- GET https://countries.dev/alpha/TR?full=true

The two requests should be made at the same time.

Fields to use:
- name, alpha2Code, alpha3Code, callingCodes, capital, subregion, region, population, demonym, area, timezones, borders, nativeName
- currencies (code, name, symbol)
- language, flag, maps.googleMaps, populationDensity

# Acceptance Criteria
- A loading state is visible while the comparison is being fetched.
- If the request fails, the card shows "Could not load the comparison."
- Choosing the two countries displays all the information requested in the Data and API section after the 'compare' button is clicked
- If user doesnt select both countries: tell user to select from both dropdown boxes. 
- if the user selects the same country twice, then show it to them, but tell them that youre looking at the same country in a funny way.

# Tech Constraints
- Next.js App Router
- TypeScript
- countries.dev only, no other data source
- Deployed to Vercel
- No database
- No authentication
- No extra pages beyond the core flow
- No new dependencies unless asked