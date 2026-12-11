<p align="center"><img src="docs/images/banner.png" alt="CropProphet mobile app for growers, with a preview of its crop risk screen"></p>

CropProphet is a mobile app that helps growers explore crop risks, understand how local weather could affect their crops, and share tips in a live forum.

![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black) ![React Native](https://img.shields.io/badge/React_Native-Expo_SDK_49-000020?style=flat&logo=expo&logoColor=white) ![Firebase](https://img.shields.io/badge/Firebase-Firestore-FFCA28?style=flat&logo=firebase&logoColor=black) ![License](https://img.shields.io/badge/license-MIT-blue?style=flat)

## Highlights

- **1 hackathon award.** Innovator's Excellence Award at YouthCodeX 2023, as recorded in the original project README. [Devpost](https://devpost.com/software/crop-prophet) · [Demo video](https://www.youtube.com/watch?v=wICABY0fqa8)
- **2 AI workflows.** Get a risk explanation from crop notes or a crop impact analysis from the local forecast.
- **3 service integrations.** OpenAI generates explanations, OpenWeather supplies forecasts, and Firestore updates the forum as posts arrive.

## Gallery

<table>
  <tr>
    <td width="50%"><img src="docs/images/src/shots/home.png" height="300" alt="Home screen with a Welcome Back header, three quick access icons, the Crop Prophet logo, the tagline Harvesting Insight, Cultivating Success, and Home, Risk, Detect and Forum tabs" /><br /><sub>Home screen and tab navigation</sub></td>
    <td width="50%"><img src="docs/images/src/shots/risk.png" height="300" alt="Risk tab with a potato risk note and a generated explanation of environmental factors that can cut potato yield, above Add Crop and Fetch Risks buttons" /><br /><sub>Risk tab with a generated breakdown of what could cut potato yield</sub></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/images/gallery-3.png" alt="Two phones: a list of forecast entries with temperature in Fahrenheit, conditions and timestamps, next to a written AI analysis of how the forecast affects corn, wheat, soybeans, tomatoes and potatoes" /><br /><sub>Detect tab with the local forecast and the AI analysis of its effect on common crops</sub></td>
    <td width="50%"><img src="docs/images/gallery-4.png" alt="Three phones: the forum post list with an Upload Post button, a full post titled The secret to growing potatoes, and the new post form with Title and Content fields" /><br /><sub>Forum post list, full post and new post form</sub></td>
  </tr>
</table>

## How it works

- **Risk** sends one OpenAI Chat Completions request per entry and displays the response in the entry's risk field.
- **Detect** uses the phone's location to request an OpenWeather forecast in Fahrenheit, then sends the forecast as text to OpenAI for crop impact analysis.
- **Forum** listens to Firestore's `forumPosts` collection with `onSnapshot`. Growers can open existing posts or publish new ones.

## Run it

Use npm and an Expo runtime compatible with SDK 49. Set up an OpenAI API key, an OpenWeather API key, and a Firebase project with Cloud Firestore enabled. Configure Firestore rules to allow the intended demo reads and writes.

```bash
git clone https://github.com/alaapjoshi/CropProphet.git
cd CropProphet
npm install
cp .env.example .env
```

Fill in the values in `.env`, then start Expo.

```bash
npm start
```

Open the app on a compatible device or emulator and grant location access to load the forecast. Restart Expo after editing `.env`.

## Stack

| Layer | Technology |
| --- | --- |
| Mobile | JavaScript, React Native 0.72, Expo SDK 49, React Navigation, React Native Paper |
| Services | OpenAI Chat Completions (`gpt-3.5-turbo`), OpenWeather forecast API, Firebase Cloud Firestore |
| Client tools | Expo CLI, Expo Location, Axios |

## Notes

- The AI responses offer general guidance. The app has no validated yield prediction or photo-based disease detection.
- Enter the crop name in the risk notes. Fetching risks replaces those notes with the generated response.
- The home shortcuts are decorative. The forum has no sign-in.
- Expo bundles `EXPO_PUBLIC_*` values into the app. Use restricted, low-limit keys for local demos.

## Author

Alaap Joshi · [GitHub](https://github.com/alaapjoshi) · [LinkedIn](https://linkedin.com/in/alaapjoshi)

## License

[MIT](LICENSE)
