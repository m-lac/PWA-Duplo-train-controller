# Duplo Train - Mobile

Single HTML file. The phone talks BLE to the trains directly
over Web Bluetooth; no ESP32 in between.

## Use

- Serve `index.html` over HTTPS, or open it from a secure
  context. Web Bluetooth requires a secure context; a plain
  HTTP page or a `file://` page will not get Bluetooth access
  in Chrome.
- Open in Chrome on Android. Tap ADD TRAIN, pick the train in
  the browser picker, repeat for the second train. Each train
  needs its own tap; the picker is a browser requirement.
- Cards: throttle ladder -40/0/35/47/60, STOP, HONK, FUEL,
  LIGHT, battery voltage, STOP ALL at the top.
- Generation is detected from the Hub Attached I/O port map
  after connecting: ports 50-54 mean 10427, ports 0/1/17/20
  mean 10874. `requestDevice` does not expose manufacturer
  data, so the system-type byte is not available to the page.
- Bonding for the 10427 is handled by the browser and the
  phone operating system; the page sends no pairing code.
- FUEL on the 10427 sends the horn. A water sound command for
  that model is not known yet.
- Newer-model voltage reads about 6 V on the same regulated
  Li-ion pack that reads lower on the older model. Scaling is
  a future tuning item.

## Limits

- iOS: Safari has no Web Bluetooth. iPhone and iPad cannot
  use this page.
- Chrome on Android is the target. Desktop Chrome also has
  Web Bluetooth where the machine has a BLE adapter.
- The train must not be connected to a CYD remote or the S3
  dispatch at the same time; a connected train does not
  advertise.
- Page state lives in the tab. Closing or reloading the page
  drops both connections; reconnect brakes first.

## Troubleshooting

- Train not in picker: train off, batteries flat, or a CYD
  remote / S3 dispatch already holds it. A connected train
  does not advertise.
- Connection attempt failed: the page retries the GATT
  connect 4 times with backoff, because the 10427 bonding
  connect can fail on the first try. If all tries fail,
  switch the train off and on, turn other controllers off,
  forget the train in Android Bluetooth settings, retry.
- Brave: Web Bluetooth is off by default. Enable
  `brave://flags/#brave-web-bluetooth-api` and relaunch,
  or use Chrome.
- GATT operation already in progress: Chrome allows one
  GATT operation per device at a time. The page serialises
  connect, discovery, notifications and every write per
  train through one queue, disables controls until setup
  finishes, and retries a busy write after a pause.
  Generation detection waits up to 6 s for the port map;
  a late map re-runs setup with the correct ports.

V4: older-train voltage-port probe, acknowledged writes,
same-train dedupe, raw notify log. Cache duplo-dispatch-v4.
