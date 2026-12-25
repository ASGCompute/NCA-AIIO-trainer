# ASG Academy for iOS

The iOS app is the same web app from the repo root, packaged with [Capacitor 9](https://capacitorjs.com). All files ship inside the app, so it works offline from the first launch and does not depend on GitHub Pages.

What the app adds on top of the website (`native.js`):
- a daily study reminder as a local notification at the time set in Profile (the "Add to calendar" button schedules it);
- a light haptic tap on answers;
- a dark status bar and splash screen;
- native share sheet for achievement cards (Share + Filesystem plugins).

The service worker is not used in the app (it registers only on https and localhost).

## Build on a Mac

Needs Xcode 26 or later and Node.js 24 or later.

```sh
cd native
npm ci
npm run ios     # copies the web app into www/ and syncs it into the Xcode project
npm run open    # opens ios/App/App.xcodeproj in Xcode
```

In Xcode: select the App target, Signing & Capabilities, pick your team. Run on a simulator or an iPhone. To publish: Product > Archive, then Distribute App > App Store Connect.

Run `npm run ios` again after every change to the web app. For the App Store archive use `npm run ios:store`, which hides the NVIDIA and AMD logos.

Bundle id: `com.asgcompute.academy`. App name: ASG Academy. iPhone only, portrait.
