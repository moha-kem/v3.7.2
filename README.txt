VERSION 3.0.0 — WEB SERVER EDITION
The Android app is a client of the Coffee Contracts web server. Login: server address + username + password. Works offline (data kept on the phone) and synchronizes automatically when the server is reachable. The old LAN PIN sync is no longer used.

COFFEE CONTRACTS v1.9.2 - ANDROID

Same app and features as the desktop v1.9.2 (www/index.html). Data is stored on the phone.

HOW TO GET THE APK (no Android Studio needed)
1. Create a free GitHub account and a new PRIVATE repository.
2. Upload ALL files of this folder (including the hidden .github folder) to it.
3. Open the Actions tab -> "Build Android APK" -> Run workflow (it also runs on each upload).
4. After ~5-8 minutes open the finished run -> Artifacts -> CoffeeContracts-APK -> download, unzip -> app-debug.apk.
5. Copy the APK to the phone, open it, allow "install unknown apps", install.

MOVING DATA: in the old app use Backup -> Download backup (.json); in this app Backup -> Import backup (.json).
Phone data lives in the app only: make a backup regularly. Uninstalling the app deletes its data.

TWO-WAY SYNC (v1.9.5)
Desktop app: Backup tab -> "Phone sync" shows ADDRESS and PIN. Phone: Backup tab -> "Sync with desktop" -> IP, port, PIN -> "Sync now (two-way)".
New/changed/deleted contracts and shipments go both ways; for the same contract the LATEST edit wins. Keep both clocks correct.
"Replace phone data with desktop data" copies the desktop over the phone (recovery option).

v2.1.0: Kebena logo is the app icon (applied automatically after "cap sync" by apply-icons.js + android-res folder - upload both). Company logos in reports, developer photo on the login screen (www/dev.jpg, www/logo-hace.png, www/logo-face.png).
