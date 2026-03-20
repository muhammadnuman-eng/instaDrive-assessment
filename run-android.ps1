# Run React Native app on physical device
# Use this script to ensure correct env vars and avoid port conflicts
$env:JAVA_HOME = "C:\Program Files\Android\Android Studio\jbr"
$env:ANDROID_HOME = "C:\Users\fali1\AppData\Local\Android\Sdk"
$env:PATH = "$env:ANDROID_HOME\platform-tools;$env:PATH"
npx react-native run-android --port 8099
