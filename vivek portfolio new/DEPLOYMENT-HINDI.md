# Firebase Hosting par publish karne ke steps

## Abhi kya ready hai
- Firebase Hosting config (`firebase.json`)
- Search engine metadata in `index.html`
- `robots.txt` (admin page ko crawling se rokta hai; ye login/security ka replacement nahi hai)
- Existing `admin.html`, `admin.js`, Firebase Authentication aur Firestore integration preserve hain.

## Publish karne se pehle required setup

1. Firebase Console: https://console.firebase.google.com/ par apna Firebase project banao ya existing project kholo.
2. Project settings → Your apps → Web app se **Firebase web app config** copy karo.
3. `firebase.js` mein pehle se configured Firebase web config rakha hai. Agar tumhara Firebase project alag hai tabhi ise apne web config se replace karo. Is file mein Firebase app ko initialize nahi karna; app.js/admin.js khud initialize karte hain. Browser wali Firebase web config use karo; service-account JSON/private key kabhi frontend mein mat daalna.
4. Authentication → Sign-in method mein Email/Password enable karo.
5. Authentication → Users mein apna admin account create karo.
6. `firestore.rules` mein `REPLACE_WITH_YOUR_ADMIN_EMAIL` ko usi admin email se replace karo. Firebase Console → Firestore Database → Rules mein updated rules publish karo.
7. Firebase Console → Firestore Database mein database create karo.

## Local check
VS Code Live Server se `index.html` kholo. `/admin.html` par admin login test karo. Profile save, resume link, skill add/delete, project add/edit/delete aur certificate add/edit/delete verify karo. Public portfolio ke light/dark mode, mobile menu, project links aur contact email draft bhi test karo.

## Hosting deploy (Windows PowerShell / VS Code terminal)

Node.js LTS install hone ke baad project folder mein ye commands chalao:

```bash
npm install -g firebase-tools
firebase login
firebase use --add
firebase deploy --only hosting
```

`firebase use --add` ke dauran wahi Firebase project select karo jisme web app aur Firestore setup kiya hai. Deploy ke baad Firebase CLI `https://PROJECT_ID.web.app` jaisa public URL dega.

## Firestore rules deploy
Agar Console mein rules manually publish nahi kiye, to Firebase CLI se:

```bash
firebase deploy --only firestore:rules
```

## Google Search mein lana
1. Public website URL deploy hone ke baad Google Search Console: https://search.google.com/search-console/ par Domain ya URL-prefix property add karo.
2. Ownership verify karo.
3. Is project ke public URL ke hisaab se `sitemap.xml` banao aur Search Console ke Sitemaps section mein submit karo. Abhi domain/project ID unknown hai, isliye sitemap mein fake URL nahi dala gaya.
4. URL Inspection mein homepage URL daal kar Request indexing karo.

Google indexing mein waqt lag sakta hai; submission se listing ki guarantee nahi hoti.

## Security reminders
- `admin.html` ko robots.txt se hide karna security nahi hai. Actual protection Firebase Authentication aur Firestore Rules provide karte hain.
- Firestore public reads ko portfolio display ke liye allow karta hai; writes sirf exact admin email ko allow honi chahiye.
- Admin password, service-account key ya private credentials kabhi `firebase.js` mein mat rakhna.
- Firebase web config browser mein visible hoti hai; security rules aur Authentication se database secure hota hai.
