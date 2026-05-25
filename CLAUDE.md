@AGENTS.md

//prequisite

1.
2. npm run reset-project

step 1
// install dependencies for splashscreen
npx expo install expo-router expo-splash-screen expo-font @react-native-async-storage/async-storage
npx expo install react-native-safe-area-context react-native-screens

npx expo install @react-native-async-storage/async-storage

step 2
// go to package.json and make this chnage
{
"main": "index.js"
}

step 3
change the layout for the app to take stackscreen for splashscreen, onboarding, auth and (tabs) route which is going to be the homescreen.

step 4
create a file for the splash, onboarding, auth and homescreen under the app folder and not (tabs)

step 5
//bottom tabs naviagtor
npx expo install @react-navigation/bottom-tabs
