# SeaSlate: setup guide (Firebase + GitHub Pages)

SeaSlate is a small website you can install on your phone like an app. **Firebase** saves your entries and handles logins, and **GitHub Pages** puts it online for free. There's no command line: everything is clicking in your browser.

It takes about 20 minutes, once.

---

## What's in this folder

| File | What it is |
|---|---|
| `index.html` | The whole app |
| `firebase.js` | Connects the app to Firebase (don't edit) |
| `config.js` | **You paste your Firebase details here** (step 4) |
| `firestore.rules` | Privacy rules you paste into Firebase (step 3) |
| `action.html` | The SeaSlate-styled page people land on from emails (confirm email, reset password) |
| `manifest.json` + `icons/` | Let phones install SeaSlate with its own icon |

---

## Part 1: Firebase (the database and logins)

### 1. Create the project
1. Go to **console.firebase.google.com** → **Create a project**.
2. Name it `SeaSlate`. You can switch Google Analytics **off**, since SeaSlate doesn't need it.
3. Click **Create project** and wait for it to finish.

### 2. Turn on the two ways to sign in
1. In the left menu, go to **Build → Authentication → Get started**.
2. In the **Sign-in method** tab:
   - Click **Email/Password** → turn on the **first** switch (Email/Password). Leave "Email link" **off**. → **Save**.
   - Click **Add new provider** → **Anonymous** → turn it on → **Save**. This is guest mode.

### 3. Create the database and its privacy rules
1. Go to **Build → Firestore Database → Create database**.
2. Location: choose **asia-east1 (Taiwan)**, or whichever is closest to you. You can't change this later.
3. Choose **Start in production mode** → **Create**.
4. Open the **Rules** tab, delete everything there, paste in the whole of `firestore.rules`, and click **Publish**.

These rules make sure each person (guests included) can only ever see their own entries, and that email accounts have to be confirmed first.

### 4. Connect SeaSlate to Firebase
1. Click the **gear icon** (top left) → **Project settings**.
2. Scroll to **Your apps** → click the **`</>`** (Web) icon.
3. Nickname: `SeaSlate`. Leave "Firebase Hosting" **unticked**. → **Register app**.
4. You'll see code with `const firebaseConfig = { apiKey: ..., authDomain: ..., ... }`.
5. Open `config.js` in this folder (any text editor works: Notepad, TextEdit or VS Code) and replace each `YOUR-...` value with the matching value from Firebase. Keep the quotes. Save the file.

These values are meant to be public. It's normal for them to be visible in your website's code, because the rules from step 3 are what protect your data.

### 5. Make the emails say "SeaSlate"
1. Still in **Project settings → General**, set **Public-facing name** to `SeaSlate`.
2. Go to **Authentication → Templates**. For **Email address verification** and **Password reset**, click the pencil icon and:
   - set **Sender name** to `SeaSlate`
   - change the **Subject** if you like, e.g. `Confirm your SeaSlate account` and `Reset your SeaSlate password`
   - click **Save**

(You'll come back here in step 9 to connect the SeaSlate email pages, once your site has an address.)

---

## Part 2: GitHub Pages (putting SeaSlate online)

### 6. Upload the files
1. Go to **github.com** and sign in.
2. Click the **+** (top right) → **New repository**.
3. Repository name: `seaslate`. Set it to **Public**. GitHub's free plan only hosts public repos, which is fine: the code has no passwords or data in it. Tick **Add a README file**. → **Create repository**.
4. On the new repo page, click **Add file → Upload files**.
5. Open this folder on your computer, select **everything inside it** (including the `icons` folder), and drag it all onto the GitHub page.
6. Wait for the files to finish uploading, then click **Commit changes** at the bottom.

Check that you can see `index.html`, `config.js` and an `icons` folder in the file list, not a folder called `tide-firebase` containing them. If they ended up inside a folder, re-upload the *contents* of the folder instead.

### 7. Switch on GitHub Pages
1. In your repo, go to **Settings** (top tab) → **Pages** (left menu).
2. Under **Build and deployment → Source**, choose **Deploy from a branch**.
3. Branch: **main**, folder: **/ (root)** → **Save**.
4. Wait 1–2 minutes and refresh the page. A link appears at the top: `https://YOUR-USERNAME.github.io/seaslate/`

That's your SeaSlate.

### 8. Tell Firebase about your new website
1. Back in Firebase: **Authentication → Settings → Authorized domains → Add domain**.
2. Add `YOUR-USERNAME.github.io` (just that, with no `https://` and no `/seaslate`).

### 9. Make email links open your SeaSlate pages
1. In Firebase: **Authentication → Templates** → open any template (pencil icon).
2. At the bottom, click **Customize action URL**.
3. Enter `https://YOUR-USERNAME.github.io/seaslate/action.html` → **Save**.

This applies to all the emails. Now when someone taps "confirm" or "reset password", they get SeaSlate's own page instead of Firebase's grey one.

### 10. Test it
1. Open your SeaSlate link and choose **Continue with email → Sign up** with your real email.
2. Check your inbox (and spam) for the email from **SeaSlate** and tap the link. You should see the teal **You're all set** page.
3. Go back to SeaSlate. It notices you've confirmed within a few seconds, or you can tap **I've confirmed it**.

### 11. Install it on your phone
- **iPhone:** open your SeaSlate link in **Safari** → tap **Share** → **Add to Home Screen**.
- **Android:** open it in **Chrome** → tap **⋮** → **Install app** (or **Add to Home screen**).

---

## Updating SeaSlate later

When you get a new version of a file (for example `index.html`), go to your repo → **Add file → Upload files** → drag the new file in → **Commit changes**. GitHub replaces the old one, and your site updates within a minute or two. Your entries aren't affected because they live in Firebase, not on GitHub.

---

## How signing in works

- **Continue with email → Sign up:** enter your email and a password. Firebase sends an email with a link to confirm you're signing up to SeaSlate. Tap it, go back to SeaSlate, and tap **I've confirmed it**.
- **Continue with email → Log in:** email and password. There's a **Forgot password?** link if you need it.
- **Continue as guest:** start straight away. Your entries are saved in Firebase under a private guest ID on that device.
- **Guest → account:** tap **Guest · Save my data** (top right) or **Create an account** in Categories. Your guest entries move into the new account. If you use an email that already has an account, SeaSlate asks for its password and adds your guest entries to it.
- **You stay logged in** until you tap **Log out**.
- **Guests can't make custom categories.** They use the six built-in ones until they create an account.

## Good to know

- **Logging out as a guest loses that guest data.** SeaSlate warns you first.
- SeaSlate keeps a copy of your data on your phone, so it opens fast and you can log things with no signal. It syncs when you're back online.
- Firebase's free plan doesn't pause or run out of credits for normal personal use.
- You can see your raw data any time in **Firestore Database → Data**.
