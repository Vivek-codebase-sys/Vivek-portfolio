# Vivek Kushwaha — Editable Portfolio

Is folder mein public portfolio aur private admin dashboard ka starter project hai.

## 1. Files
- `index.html` — public portfolio
- `admin.html` — private admin dashboard
- `style.css`, `admin.css` — design
- `app.js`, `admin.js` — website logic
- `firebase.js` — Firebase web config
- `firestore.rules` — database security rules

## 2. Firebase setup (ek baar karna hoga)
1. https://console.firebase.google.com/ par jaakar project create karo.
2. Project settings → Your apps → Web app register karo.
3. Firebase ka **web app config** `firebase.js` mein paste karo. Service account/private key kabhi yahan paste mat karna.
4. Authentication → Sign-in method → Email/Password enable karo.
5. Authentication → Users → Add user. Apna admin email aur strong password banao. Is email ko public mat rakho.
6. Firestore Database create karo.
7. Firestore → Rules mein `firestore.rules` ka content paste karo. `REPLACE_WITH_YOUR_ADMIN_EMAIL` ko apne admin email se replace karo, phir Publish karo.
8. `admin.html` par apne banaye admin user se login karo.

## 3. Run locally
ES module aur Firebase imports ke liye VS Code mein **Live Server** extension use karo:
- Folder VS Code mein open karo.
- `index.html` par right-click → Open with Live Server.
- Admin ke liye browser mein `/admin.html` open karo.

## 4. Publish
GitHub Pages ya Firebase Hosting par deploy kar sakte ho. Firebase Hosting is project ke Firebase setup ke saath convenient rahega.

## Security notes
- `firebase.js` mein Firebase web config frontend ke liye hota hai; ise password ya service-account key na samjho.
- Real protection Firestore security rules aur Firebase Authentication se aati hai.
- Rules mein admin email ko apne exact Firebase Auth email se replace karna zaroori hai.
- Firestore ko kabhi `allow read, write: if true` ke saath publish mat karna.
- Admin dashboard URL chhupana security nahi hai; rules hi access control karti hain.
- Public contact email wahi rakho jo tum public karna chahte ho.

## Updated portfolio features
- Premium dark navy, violet aur cyan visual design; mobile responsive layout.
- Hero section mein profile photo, code window aur floating labels.
- Scroll progress, reveal animations, hover states aur reduced-motion support.
- Light/Dark mode visitor ke browser mein save hota hai.
- Projects mein image, description, technology tags aur project link.
- Certificates mein image preview, issuer aur extra details.
- Admin dashboard se profile, resume link, skills, projects aur certificates manage kar sakte ho; projects/certificates ke liye Edit aur Delete actions hain.
- Firebase initialization ko single-init pattern par fix kiya gaya hai.

## Naye portfolio features
- Navbar ka Light/Dark mode visitor ke browser mein save hota hai.
- Contact form message ko visitor ke email app mein draft karta hai; send karne ke liye email app configured hona chahiye.
- Admin dashboard ke Profile section mein Resume URL add karoge tabhi Resume button dikhega. Direct public PDF URL use karo.
- Hero photo ke liye `profile-optimized.jpg` file use hoti hai. Is file ko replace karte waqt wahi filename rakho.
- Headline, intro aur education line `/admin.html` ke Profile section se edit hoti hai.
- Certificate add karte waqt certificate image ka direct public URL aur optional detail diya ja sakta hai. Image optional hai.
- Education, skills, learning focus aur career direction ke sections portfolio mein diye gaye hain. Apne actual updates Admin panel se maintain karo.

## Abhi included sample content
Tumhare diye hue details ke hisaab se BCA student, expected graduation 2029, GitHub, LinkedIn aur teen certificates ka sample content rakha hai. Dashboard se baad mein update kar sakte ho.
