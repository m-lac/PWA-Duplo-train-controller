# Duplo Train Controller - Mobile PWA

A phone web app that drives LEGO Duplo trains directly over Bluetooth Low Energy (Web Bluetooth). The page holds up to two train cards, each with its own controls, plus a STOP ALL button.

Live demo: https://m-lac.github.io/PWA-Duplo-train-controller/

## Screenshots

<img src="screenshots/initial.png" width="320" alt="Two empty train cards with ADD TRAIN buttons and gear track at halt">

Start screen - two train cards, gear track at halt, ready to connect.

<img src="screenshots/pairing.png" width="320" alt="Browser Bluetooth picker showing a DUPLO Train">

Browser picker - pick the train to connect it to a card.

<img src="screenshots/both-ready.png" width="320" alt="Both train cards connected and ready">

Both trains connected - 10427 newer and 10874 older, each with its own controls. Screenshot predates the gear display.

## Tested trains

- 10874 (older generation)
- 10427 (newer generation)

Field tested with both generations running at once, and with two people on two phones each driving one train.

## Controls

- Speed ladder with track display: five segments between two arrows, the active segment is red in reverse and yellow in forward gear 1 to 3, a bullet marks the halt at stop (speed values -40, 0, 35, 47, 60, shown small in the status line)
- STOP, HONK, FUEL, LIGHT
- STOP ALL stops every connected train
- Battery voltage as reported by the train

The train generation is detected after connecting, and the matching command set is used automatically. On the 10427, FUEL sends the horn sound.

## Use

1. Open the demo link in Chrome on Android.
2. Tap ADD TRAIN and pick the train in the browser picker. Repeat for a second train.
3. Drive with the speed ladder and buttons on each card.

## Browser

- Chrome on Android is the target browser.
- Brave works after enabling `brave://flags/#brave-web-bluetooth-api` and relaunching.
- Web Bluetooth is unavailable on iOS, so iPhone and iPad cannot run this page.

## Offline and privacy

The first load needs HTTPS, because Web Bluetooth requires a secure context. After that first load the page installs as a PWA and runs from cache with the network off, Bluetooth included.

All control traffic stays on the local Bluetooth link between phone and train. Telemetry, reporting and analytics are absent from the code. The app works without an account.

## Troubleshooting

- Train missing from the picker: check the train is on, batteries have charge, and every other controller is off. A connected train stops advertising, so one controller per train at a time applies - a second phone or another controller holding the train hides it from the picker.
- Train connects but ignores commands: this is a pairing glitch. Forget the train in Android Bluetooth settings, then add it again from the page.
- Page state lives in the tab. Closing or reloading the page drops the connections; reconnect with ADD TRAIN.

## Note

This is an independent hobby project. It is not affiliated with the LEGO Group.
