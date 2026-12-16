// assets/legal-content.js
// Note: When editing TERMS_MARKDOWN or PRIVACY_MARKDOWN inside backticks (`...`),
// escape any literal backtick as \` and any ${ as \${.

window.BRIGHTER_CONFIG = {
  appName: 'Brighter',
  supportEmail: 'brightersupport@gmail.com',
  supabaseUrl: 'https://xxswbinavcjerqocoysy.supabase.co',
  supabaseAnonKey:
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inh4c3diaW5hdmNqZXJxb2NveXN5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTEzOTQ5NzMsImV4cCI6MjEwNjk3MDk3M30.JRu_tiUAnoS4SAcK8asnzO6nv9xWYR_5dOal5oH5TRk',
  googleWebClientId:
    '984239593542-b397khlohssdptr78sgm7jcb28hk3aen.apps.googleusercontent.com',
};

window.TERMS_MARKDOWN = `# Terms of Service and End User License Agreement (EULA) for Brighter

**Effective Date:** January 1, 2025
**Contact Email:** brightersupport@gmail.com

## 1. Acceptance of Terms
By downloading, installing, signing into, or using **Brighter** ("the App"), you agree to be bound by these Terms of Service, including the End User License Agreement ("EULA") below, and our Privacy Policy. If you do not agree, do not download, install, or use the App.

---

## 2. End User License Agreement (EULA)

### A. Grant of License
Subject to your compliance with these Terms, the developer of Brighter grants you a **limited, non-exclusive, non-transferable, non-sublicensable, revocable license** to download, install, and use a copy of Brighter on a compatible mobile device that you own or control, strictly for your **personal, non-commercial educational use**.

### B. License Restrictions
You agree that you will **not**, directly or indirectly:
* Copy, modify, adapt, translate, or create derivative works based on the App's source code, UI design, or proprietary assets (except where expressly permitted for open-source components under their respective Open Source Licenses).
* Reverse engineer, decompile, disassemble, or attempt to extract the source code of the App, except to the extent expressly permitted by applicable law.
* Rent, lease, lend, sell, redistribute, sublicense, or commercially exploit the App or any curated Learning Materials provided inside the App.
* Scrape, bulk-download, or systematically redistribute curated Subjects, Topics, Flashcards, or Questionnaires from the **Learning Materials** tab.
* Remove, alter, or obscure any copyright, trademark, or proprietary notices in the App.
* Bypass, tamper with, or interfere with advertising delivery (AdMob), authentication, or security mechanisms of the App.

### C. Intellectual Property & Open Source Components
* **App & Curated Materials:** Brighter, including its branding, layout, software, and curated Learning Materials, is licensed—not sold—to you, and all rights not expressly granted remain with the developer.
* **Open Source Software:** Brighter incorporates third-party open-source libraries governed by their own license terms (viewable inside the App under **Settings -> About -> Open Source Licenses**). Nothing in this EULA restricts your rights under those open-source licenses.

### D. Platform & App Store Terms
* This EULA is solely between you and the developer of Brighter, not Google LLC or Apple Inc. ("App Store Providers").
* App Store Providers have no obligation to provide maintenance or support services for Brighter.
* To the maximum extent permitted by law, App Store Providers have no warranty obligation with respect to Brighter and are third-party beneficiaries of this EULA with the right to enforce it against you in relation to your use of the App downloaded from their store.

### E. Termination of License
This license is effective until terminated. Your rights under this EULA terminate automatically without notice if you fail to comply with any of its terms. Upon termination, you must cease all use of the App and uninstall all copies from your devices.

---

## 3. Account & Eligibility
* Access to Brighter requires signing in with a valid Google account via Google Sign-In.
* You are responsible for maintaining the security of your Google account and device.
* If you wish to delete your backend authentication account without opening the App, you can submit a request at **http://localhost:5500/delete-account.html** or email \`brightersupport@gmail.com\`.

## 4. Offline-First Storage and Data Responsibility
* Brighter stores your created Questionnaires, Flashcards, Pomodoro bundles, Settings, and Statistics **locally on your device**.
* **No Automatic Cloud Sync:** Brighter does not sync or back up your personal study materials to our servers.
* **Data Loss Warning:** Signing out (which wipes local storage), clearing app data, uninstalling the App, or losing/resetting your device will permanently delete your local study data. You are solely responsible for creating backups using **Export as DOCX** or **Export User Data (JSON)**.

## 5. User Content and AI Prompts
* You retain full ownership of the questionnaires, flashcards, and notes you create or import into Brighter.
* Brighter provides ready-made AI prompt templates that you can copy or export for use with external AI tools. Brighter is not responsible for the availability, accuracy, or output of any third-party AI service you choose to use.
* You agree not to import or distribute unlawful, infringing, or malicious \`.docx\` files.

## 6. Advertisements
Brighter is supported by advertisements served through **Google AdMob** (including Native, Banner, and Interstitial ads). By using the App, you consent to the display of these advertisements.

## 7. Disclaimer of Warranties
Brighter is provided **"AS IS"** and **"AS AVAILABLE"** without warranties of any kind, express or implied. We do not guarantee uninterrupted or error-free operation, exact grading in every edge case, or specific academic or exam results.

## 8. Limitation of Liability
To the maximum extent permitted by law, the developer of Brighter shall not be liable for any indirect, incidental, special, consequential, or data-loss damages (including lost study materials, missed timers, or service interruptions) arising from your use of or inability to use the App.

## 9. Changes to These Terms
We may update these Terms of Service and EULA from time to time. Continued use of Brighter after updates take effect constitutes your acceptance of the revised Terms.

## 10. Contact Information
For support, feedback, or legal inquiries, contact \`brightersupport@gmail.com\`.`;














window.PRIVACY_MARKDOWN = `# Privacy Policy for Brighter

**Effective Date:** January 1, 2025
**Contact Email:** brightersupport@gmail.com

## 1. Overview
Brighter is an offline-first educational and active-learning application. We respect your privacy and collect only the minimum personal information necessary to authenticate your account, deliver curated learning materials, and display advertisements.

## 2. Information We Collect and Store

### A. Authentication & Account Data (Stored on Backend)
When you sign in using **Continue with Google**, Brighter uses Google Sign-In and Supabase Authentication to verify your identity. On our backend (\`user_data\` table and Supabase Auth), we collect and store **only** your authentication details:
* **User ID** (unique authentication identifier generated by Supabase Auth)
* **Email Address (Gmail)** associated with your Google account
* **Account Creation Date**

We do **not** upload, store, or back up your personal questionnaires, flashcards, Pomodoro bundles, scratchpad notes, or session statistics on our servers.

### B. Locally Stored Study Data (On-Device Only)
All study content you create, import, or record is stored **locally on your device**:
* Questionnaires and Flashcard decks
* Pomodoro Time Maker bundles
* Session Statistics and quiz results
* App preferences (Dark Mode, notification toggle, font sizes, and card sizes)
* Cached read-only Learning Materials, App Manual, FAQs, and KaTeX math rendering assets

Because this data lives only on your device, **signing out or uninstalling Brighter permanently deletes all locally stored study data**. You can back up your materials anytime using **Export as DOCX** or **Export User Data (JSON)** in Settings.

### C. Advertising Data (Google AdMob)
Brighter displays Native, Banner, and Interstitial ads using **Google Mobile Ads (AdMob)**. Google AdMob may automatically collect and process certain device and usage information, including:
* Advertising ID (e.g., Android Advertising ID / iOS IDFA)
* IP address (used for general location/region estimation and fraud prevention)
* Device information (model, OS version, screen size, language)
* App interaction and ad performance diagnostics

For details on how Google uses data from apps that use its services, please review Google's Privacy Policy at https://policies.google.com/privacy.

### D. File Access, Notifications & Network Checks
* **Document Picker & Sharing:** When you import a \`.docx\` file or export \`.docx\` / \`.json\` backups, Brighter reads or writes only the specific file you select or export.
* **Local Notifications:** With your permission, Brighter schedules offline daily study reminders locally on your device. No push notification tokens or personal study data are transmitted to external notification servers.
* **Network Connectivity:** Brighter checks network availability to load online Learning Materials, fetch app configuration/FAQs/App Manual, and cache math rendering files.

## 3. How We Use Your Information
We use the limited information collected solely to:
* Authenticate and maintain your user session
* Provide online Learning Materials, FAQs, App Manual, and app updates
* Serve advertisements via Google AdMob to keep Brighter free
* Respond to support or feedback emails sent to \`brightersupport@gmail.com\`

## 4. Data Sharing and Selling
We do **not** sell, rent, or trade your personal data. Data is shared only with essential service providers required to operate the app:
* **Google Sign-In & Supabase** (authentication and \`user_data\` record storage)
* **Google AdMob** (advertising delivery and measurement)

## 5. Account Deletion
You can request permanent deletion of your Brighter authentication account and backend \`user_data\` record **without entering the app** by visiting our Account Deletion page:
* **Account Deletion URL:** http://localhost:5500/delete-account.html

You may also request account deletion by emailing \`brightersupport@gmail.com\` from your registered Google email address. Please export your \`.docx\` files or JSON backup before deleting your account or signing out.

## 6. Children's Privacy
Brighter is not directed to children under the age of 13 (or the applicable minimum age in your jurisdiction). If you believe a child has provided personal authentication information, contact \`brightersupport@gmail.com\` so we can remove it.

## 7. Changes to This Policy
We may update this Privacy Policy periodically. Updates will be reflected directly on this page with an updated Effective Date.

## 8. Contact Us
If you have questions about this Privacy Policy, email us at \`brightersupport@gmail.com\`.`;
