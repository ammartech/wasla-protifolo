# Wasla | Ride booking in Damietta

Ammar Elbedweihy · Software engineering portfolio

Wasla is a web platform for ride booking and parcel delivery in Damietta, Egypt. Riders choose a route and compare fares up front. Drivers manage availability, review offers, and move accepted trips through pickup and completion.

![Wasla rider interface showing a route across Damietta and fare estimates for different vehicles](screenshots/rider-booking.jpg)

## Try the fare estimator

The public demo adapts Wasla's original road graph and fare rules for five Damietta landmarks. Choose a pickup and destination, switch between ride and parcel estimates, or reverse the route. The preview calculates a clear-road route and compares sample prices in EGP. It runs entirely in the browser with no account or database.

From the repository root, run:

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory docs
```

Open [http://127.0.0.1:8000](http://127.0.0.1:8000). To host the same demo on GitHub Pages, select **Deploy from a branch** and choose **main** and **/docs** in the repository's Pages settings.

## Engineering highlights

| Part of the full platform | Implementation |
| --- | --- |
| Rider and driver experience | React and TypeScript, with mobile layouts, Arabic right-to-left support, and Leaflet maps |
| Routing and pricing | Go estimates the route and vehicle fares. The full app supports OSRM routing and an illustrated road graph for simulation. |
| Dispatch | A background worker uses PostgreSQL row locks to claim queued trips. A partial unique index prevents a driver from holding two active trips. |
| Booking and trip state | Idempotency keys handle retried bookings. The API coordinates trip states and separates rider, driver, and admin views. |
| Data and operation | PostgreSQL with PostGIS support, packaged with Docker Compose for local development |

## More screens

These screenshots were captured from the original React interface using sample locations, fares, and a simulated driver offer.

| Driver offer · dark mode | Rider booking · Egyptian Arabic |
| --- | --- |
| [<img src="screenshots/driver-offer.jpg" alt="Driver workspace with a simulated ride offer and route map" width="510">](screenshots/driver-offer.jpg) | [<img src="screenshots/rider-mobile-arabic.jpg" alt="Right-to-left Wasla rider booking screen on mobile" width="210">](screenshots/rider-mobile-arabic.jpg) |

## Browse the demo source

- [Route and fare logic](docs/quote.js) finds the shortest path on the sample graph and estimates fares for each vehicle.
- [Damietta sample data](docs/damietta.js) defines the landmarks, roads, and fare parameters.
- [Browser interface](docs/index.html) and [interaction code](docs/app.js) render the estimate and update it as the route changes.

The full application source is private. Contact me through my profile for a walkthrough of the booking and dispatch flow.
