This is a new [**React Native**](https://reactnative.dev) project, bootstrapped using [`@react-native-community/cli`](https://github.com/react-native-community/cli).

# Getting Started

> **Note**: Make sure you have completed the [Set Up Your Environment](https://reactnative.dev/docs/set-up-your-environment) guide before proceeding.

## Step 1: Start Metro

First, you will need to run **Metro**, the JavaScript build tool for React Native.

To start the Metro dev server, run the following command from the root of your React Native project:

```sh
# Using npm
npm start

# OR using Yarn
yarn start
```

## Step 2: Build and run your app

With Metro running, open a new terminal window/pane from the root of your React Native project, and use one of the following commands to build and run your Android or iOS app:

### Android

```sh
# Using npm
npm run android

# OR using Yarn
yarn android
```

### iOS

For iOS, remember to install CocoaPods dependencies (this only needs to be run on first clone or after updating native deps).

The first time you create a new project, run the Ruby bundler to install CocoaPods itself:

```sh
bundle install
```

Then, and every time you update your native dependencies, run:

```sh
bundle exec pod install
```

For more information, please visit [CocoaPods Getting Started guide](https://guides.cocoapods.org/using/getting-started.html).

```sh
# Using npm
npm run ios

# OR using Yarn
yarn ios
```

If everything is set up correctly, you should see your new app running in the Android Emulator, iOS Simulator, or your connected device.

This is one way to run your app — you can also build it directly from Android Studio or Xcode.

## Step 3: Modify your app

Now that you have successfully run the app, let's make changes!

Open `App.tsx` in your text editor of choice and make some changes. When you save, your app will automatically update and reflect these changes — this is powered by [Fast Refresh](https://reactnative.dev/docs/fast-refresh).

When you want to forcefully reload, for example to reset the state of your app, you can perform a full reload:

- **Android**: Press the <kbd>R</kbd> key twice or select **"Reload"** from the **Dev Menu**, accessed via <kbd>Ctrl</kbd> + <kbd>M</kbd> (Windows/Linux) or <kbd>Cmd ⌘</kbd> + <kbd>M</kbd> (macOS).
- **iOS**: Press <kbd>R</kbd> in iOS Simulator.

## Congratulations! :tada:

You've successfully run and modified your React Native App. :partying_face:

### Now what?

- If you want to add this new React Native code to an existing application, check out the [Integration guide](https://reactnative.dev/docs/integration-with-existing-apps).
- If you're curious to learn more about React Native, check out the [docs](https://reactnative.dev/docs/getting-started).

# Push Notifications Testing (FCM + Cloud Functions)

This app listens for FCM notifications and opens the `Deliveries` screen when you tap a notification.
The push is sent by a Cloud Function when a new Firestore document is created in `deliveries/{deliveryId}`.

## Step-by-step (easy)
1. Start the app.
2. Login as the driver.
3. When the app asks for notification permission, tap **Allow**.
4. Wait for ~20-30 seconds so the app can register the FCM token.
5. Check Firestore token registration:
   - Open Firebase Console -> **Firestore Database**.
   - Open the `users` collection and find your driver document (doc id = your email in lower-case).
   - Confirm `fcmTokens` has at least 1 token.
6. Deploy (or make sure) the Cloud Function is available:
```sh
firebase deploy --only functions:sendDeliveryNotification
```
7. Trigger a test push by creating a new document in `deliveries`:
   - Create the document with these fields (example values):
```json
{
  "orderId": "TEST-101",
  "assignedDriverId": "your_driver_email_lowercase",
  "customerName": "Test User",
  "addressText": "Test Address",
  "status": "pending"
}
```
   - Important: `assignedDriverId` must match the `users` document id (lower-case email).
8. Foreground test (app open): create the test delivery again, expect an in-app alert. Tap **Open Deliveries**.
9. Background test (app in background): create the test delivery again, expect a system notification. Tap it to open `Deliveries`.
10. Killed test (app fully closed): force close the app, create the test delivery again, then tap the notification to open `Deliveries`.

## If it doesn’t work
1. Confirm `assignedDriverId` is correct (must match the `users/{docId}`).
2. Confirm `users/{docId}` has `fcmTokens` (not empty).
3. Open Firebase Console -> **Functions** -> **Logs** and check `sendDeliveryNotification` logs.

# Troubleshooting

If you're having issues getting the above steps to work, see the [Troubleshooting](https://reactnative.dev/docs/troubleshooting) page.

# Learn More

To learn more about React Native, take a look at the following resources:

- [React Native Website](https://reactnative.dev) - learn more about React Native.
- [Getting Started](https://reactnative.dev/docs/environment-setup) - an **overview** of React Native and how setup your environment.
- [Learn the Basics](https://reactnative.dev/docs/getting-started) - a **guided tour** of the React Native **basics**.
- [Blog](https://reactnative.dev/blog) - read the latest official React Native **Blog** posts.
- [`@facebook/react-native`](https://github.com/facebook/react-native) - the Open Source; GitHub **repository** for React Native.
