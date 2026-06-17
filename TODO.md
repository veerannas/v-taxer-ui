# TODO List for Replacing Hardcoded Base URL

- [x] Create src/config.js with export const BASE_URL = 'http://localhost:8080';
- [x] Add import { BASE_URL } from '../config'; to each affected file.
- [x] Replace all occurrences of 'http://localhost:8080' with `${BASE_URL}` in fetch URLs in:
  - src/pages/LoginPage.js
  - src/pages/TaxReturnDrafts.js
  - src/pages/OtherDocuments.js
  - src/pages/RegisterPage.js
  - src/pages/PersonalInfoPage.js
  - src/pages/Dashboard.js
  - src/pages/Customers.js
- [ ] Test the application to ensure all API calls work correctly with the new variable.

Next steps:
- Edit each file one by one to add import and replace URLs.
