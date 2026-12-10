# CropProphet

> A mobile app that helps farmers spot crop risks with AI, see how the weather will affect their crops, and trade tips in a forum.

![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black) ![React Native](https://img.shields.io/badge/React_Native-Expo_SDK_49-000020?style=flat&logo=expo&logoColor=white) ![Firebase](https://img.shields.io/badge/Firebase-Firestore-FFCA28?style=flat&logo=firebase&logoColor=black) ![License](https://img.shields.io/badge/license-MIT-blue?style=flat)

![Project cover](docs/images/cover.png)

## About

Built solo at **YouthCodeX 2023**, where it won the **Innovator's Excellence Award** ([Devpost](https://devpost.com/software/crop-prophet), [demo video](https://www.youtube.com/watch?v=wICABY0fqa8)). Unexpected weather, pests and disease can wipe out a harvest, and small farmers rarely have an agronomist on call. CropProphet puts three tools in one React Native app: an AI explanation of what could hurt a given crop, an AI reading of the local weather forecast, and a community forum for growers. It chains a live OpenWeather forecast into a GPT prompt and syncs forum posts in real time with Firestore.

## Features

- Lets users add crops with risk notes and fetches a detailed explanation of what could reduce each crop's yield from OpenAI's gpt-3.5-turbo.
- Pulls a multi-day OpenWeather forecast for the phone's current location and lists temperature and conditions in Fahrenheit.
- Generates an AI analysis of how that forecast will affect common crops.
- Streams forum posts live from Firebase Firestore, with a full-post view and a form to publish new posts.

## Gallery

<table>
  <tr>
    <td width="50%"><img src="docs/images/gallery-1.png" alt="Home screen with a Welcome Back header, three quick access icons, the Crop Prophet logo, the tagline Harvesting Insight, Cultivating Success, and Home, Risk, Detect and Forum tabs" /><br /><sub>Home screen with quick access icons, the logo and the app's tagline</sub></td>
    <td width="50%"><img src="docs/images/gallery-2.png" alt="Risk tab with a potato risk note and a generated explanation of environmental factors that can cut potato yield, above Add Crop and Fetch Risks buttons" /><br /><sub>Risk tab: a generated breakdown of what could cut potato yield</sub></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/images/gallery-3.png" alt="Two phones: a list of forecast entries with temperature in Fahrenheit, conditions and timestamps, next to a written AI analysis of how the forecast affects corn, wheat, soybeans, tomatoes and potatoes" /><br /><sub>Detect tab: the local forecast and the AI analysis of its effect on common crops</sub></td>
    <td width="50%"><img src="docs/images/gallery-4.png" alt="Three phones: the forum post list with an Upload Post button, a full post titled The secret to growing potatoes, and the new post form with Title and Content fields" /><br /><sub>Forum tab: post list, full post and new post form</sub></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/images/gallery-5.png" alt="Diagram: the CropProphet app connects to OpenAI Chat Completions, the OpenWeather forecast API and Firebase Firestore; a separate Flask + YOLOv5 experiment is shown apart, not part of this repo and never called by the app" /><br /><sub>The app and its three services, with the separate YOLOv5 experiment set apart</sub></td>
    <td width="50%"></td>
  </tr>
</table>

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React Native 0.72, Expo SDK 49, React Navigation (bottom tabs + stack), React Native Paper |
| Backend | Firebase Cloud Firestore (forum posts) |
| APIs | OpenAI Chat Completions (gpt-3.5-turbo), OpenWeather 5-day forecast, Expo Location |
| Tools | Expo CLI, Axios |

## Getting Started

This app is pinned to **Expo SDK 49**. Current Expo Go no longer opens SDK 49 projects. Use an Expo Go build for SDK 49 on a supported device or emulator, or create a development build for this project.

### Prerequisites

- Node.js 18+ and npm.
- An Expo Go build for SDK 49 or a development build, running on a supported phone, iOS Simulator or Android emulator.
- An OpenAI API key, an OpenWeather API key, and a Firebase project with Cloud Firestore enabled.

### Installation

~~~bash
git clone https://github.com/alaapjoshi/CropProphet.git
cd CropProphet
npm install
cp .env.example .env
# fill in .env with your OpenAI, OpenWeather and Firebase values
~~~

Expo embeds every `EXPO_PUBLIC_*` value in the app bundle, so anyone with the built app can read these keys. Use restricted, low-limit keys for local demos, and protect Firestore with security rules.

### Usage

~~~bash
npx expo start
~~~

Scan the QR code with an Expo Go build for SDK 49 (or press `i` for a compatible iOS Simulator). For a development build, install it first and start Metro with `npx expo start --dev-client`. Use the bottom tabs:

- **Risk**: tap **Add Crop**, type risk notes into the new field, then tap **Fetch Risks** to get an explanation for each entry.
- **Detect**: allow location access to load the forecast; the AI analysis appears above the list.
- **Forum**: tap a post to read it, or **Upload Post** to publish a new one.

Restart Expo after editing `.env`.

## Project Structure

~~~text
CropProphet/
  App.jsx                 # bottom-tab navigation (Home, Risk, Detect, Forum)
  src/config/             # API keys and Firebase config, read from .env
  src/screens/            # home, crop risk and weather screens
  src/screens/forum/      # forum list, post detail and new-post screens
  assets/                 # logo, icons and images
  app.json                # Expo app config
  docs/images/            # README cover and gallery, with HTML sources and render script in src/
  .env.example            # template for the keys the app needs
  LICENSE                 # MIT
~~~

## How It Works

~~~mermaid
flowchart LR
  App[Expo app] -->|crop + risk notes| OpenAI[OpenAI gpt-3.5-turbo]
  App -->|device location| Weather[OpenWeather forecast API]
  Weather -->|forecast list| App
  App -->|forecast as text| OpenAI
  OpenAI -->|written analysis| App
  App <-->|forumPosts, onSnapshot| Firestore[(Cloud Firestore)]
~~~

The Risk tab sends one Chat Completions request per crop entry and shows each reply under its entry. The Detect tab asks for location permission, fetches the OpenWeather 5-day forecast in imperial units, turns it into plain text, and asks the model how that weather will affect common crops. The forum subscribes to the `forumPosts` collection with Firestore's `onSnapshot`, so new posts show up without a refresh.

The Risk tab has no field for the crop name, so the crop is described in the risk notes. The home screen's quick access icons are decorative, and the forum has no sign-in. API keys ship inside the app bundle, so a real release would move the OpenAI call behind a small authenticated backend. AI output is general guidance, not a validated yield prediction.

During the hackathon, a separate Flask + YOLOv5 leaf disease detection experiment lived in a separate local folder. It is not included in this repo, was never connected to the app, and the app never calls it.

## Future Improvements

- Move the OpenAI requests to a server so no private key is shipped to devices.
- Add photo-based leaf disease detection; the separate Flask + YOLOv5 experiment is not included here and was never connected to the app.
- Add sign-in and Firestore security rules for the forum.
- Make the home screen shortcuts navigate to their tabs.
- Add a crop name field to the Risk tab.
- Upgrade the project to a current Expo SDK.

## Author

**Alaap Joshi** - Computer Science + Data Science, Rutgers University-New Brunswick
[GitHub](https://github.com/alaapjoshi) | [LinkedIn](https://linkedin.com/in/alaapjoshi)

## License

MIT. See [LICENSE](LICENSE).
