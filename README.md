# CropProphet

> A mobile app that helps farmers spot crop risks with AI, see how the weather will affect their crops, and trade tips in a forum.

![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black) ![React Native](https://img.shields.io/badge/React_Native-Expo_SDK_49-000020?style=flat&logo=expo&logoColor=white) ![Firebase](https://img.shields.io/badge/Firebase-Firestore-FFCA28?style=flat&logo=firebase&logoColor=black) ![Award](https://img.shields.io/badge/YouthCodeX-Innovator's_Excellence_Award-38BDF8?style=flat)

![Project cover](docs/images/cover.png)

## About

Unexpected weather, pests and disease can wipe out a harvest, and small farmers rarely have an agronomist on call. CropProphet puts three tools in one React Native app: an AI explanation of what could hurt a given crop, an AI reading of the local weather forecast, and a community forum for growers. It chains a live OpenWeather forecast into a GPT prompt and syncs forum posts in real time with Firestore. It won the **Innovator's Excellence Award** at **YouthCodeX** ([Devpost](https://devpost.com/software/crop-prophet), [demo video](https://www.youtube.com/watch?v=wICABY0fqa8)).

## Features

- Lets users add crops with risk notes and fetches a detailed explanation of what could reduce each crop's yield from OpenAI's gpt-3.5-turbo.
- Pulls a multi-day OpenWeather forecast for the phone's current location and lists temperature and conditions in Fahrenheit.
- Generates an AI analysis of how that forecast will affect common crops.
- Streams forum posts live from Firebase Firestore, with a full-post view and a form to publish new posts.

## Gallery

<table>
  <tr>
    <td width="50%"><img src="docs/images/gallery-1.png" alt="CropProphet home screen with Welcome Back header, quick access icons and the app logo" /><br /><sub>Home screen with quick access icons and the app's tagline</sub></td>
    <td width="50%"><img src="docs/images/gallery-2.png" alt="Risk tab showing a generated explanation of factors that can cut potato yield" /><br /><sub>AI crop risk analysis for potatoes</sub></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/images/gallery-3.png" alt="Forecast list for the current location next to an AI analysis of how the weather affects common crops" /><br /><sub>Local forecast and its AI crop-impact analysis</sub></td>
    <td width="50%"><img src="docs/images/gallery-4.png" alt="Forum post list, a full post, and the new post form" /><br /><sub>Community forum backed by Firestore</sub></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/images/gallery-5.png" alt="Architecture diagram: the Expo app calls OpenAI, OpenWeather and Firestore; a separate YOLOv5 server is not yet connected" /><br /><sub>How the app and its services fit together</sub></td>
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

### Prerequisites

- Node.js 18+ and npm.
- Expo Go on a phone, or the iOS Simulator / Android emulator.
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

Scan the QR code with Expo Go (or press `i` for the iOS Simulator). Use the bottom tabs:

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
  docs/images/            # README cover and gallery, with HTML sources in src/
  .env.example            # template for the keys the app needs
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

During the hackathon a separate Flask server with a custom YOLOv5 model for leaf disease detection was also built, but it is kept outside this repo and the app does not call it yet.

## Known Limitations

- API keys ship inside the app bundle. A real release would move the OpenAI call behind a small authenticated backend.
- The Risk tab has no field for the crop name, so the crop is described in the risk notes.
- The home screen's quick access icons are decorative, and the forum has no sign-in.
- AI output is general guidance, not a validated yield prediction.

## Future Improvements

- Move the OpenAI requests to a server so no private key is shipped to devices.
- Connect the YOLOv5 leaf disease model so farmers can diagnose a photo of a leaf.
- Add sign-in and Firestore security rules for the forum.
- Make the home screen shortcuts navigate to their tabs.

## Author

**Alaap Joshi** - Computer Science + Cognitive Science, Rutgers University-New Brunswick
[GitHub](https://github.com/alaapjoshi) | [LinkedIn](https://linkedin.com/in/alaapjoshi)

TODO(Alaap): list any YouthCodeX teammates here, and trim About and Features to the parts you built if this was a team project.

## License

TODO(Alaap): no license yet. Add an MIT LICENSE (copyright Alaap Joshi) if you want one, then replace this line with: MIT. See [LICENSE](LICENSE).
