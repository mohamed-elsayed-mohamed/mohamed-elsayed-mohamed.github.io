/* Gallery content. To add or remove media, edit the lists below.
   Each item: [file, caption]. Files live in assets/gallery/<dir>/.
   A thumbnail is optional: assets/gallery/thumbs/<dir with / as __>__<file>.jpg
   An item with an empty file name ('') shows a "coming soon" placeholder.

   The project marked recent is listed first and opens by default. To replace a placeholder, put a screenshot in
   assets/gallery/wolven-peak/ and write its file name in place of ''. */
window.PFGalleryData = [
  { id: 'wolven-peak', group: 'personal', recent: true, from: [2026, 11], to: [2026, 12], ongoing: true, title: 'Wolven Peak', tech: '.NET · WPF · Kafka · gRPC · PostgreSQL · OpenTelemetry', dir: 'wolven-peak', items: [
    ['', 'Desktop client'],
    ['', 'Knowledge revisions and publishing'],
    ['', 'Private career records'],
    ['', 'Observability and tracing']
  ] },
  { id: 'shoplex', group: 'iti', from: [2021, 4], to: [2021, 6], title: 'ShopLex', tech: 'Android · Kotlin · Firebase', dir: 'shoplex', items: [
    ['shoplex-evolution.mp4', 'From wireframe to final screens'],
    ['deck-s24-1.png', 'How the three apps connect'],
    ['deck-s27-2.jpg', 'Customer home'],
    ['deck-s28-1.jpg', 'Product page'],
    ['deck-s29-1.jpg', 'Filtering and sorting'],
    ['deck-s29-2.jpg', 'Chat with the seller'],
    ['deck-s27-1.jpg', 'Shopping cart'],
    ['deck-s30-2.jpg', 'Seller: current orders'],
    ['deck-s30-1.jpg', 'Seller: products'],
    ['deck-s32-1.png', 'Admin: product approval']
  ] },
  { id: 'smart-home', group: 'uni', from: [2017, 1], to: [2017, 7], title: 'Smart Home & Car', tech: 'Android · Java · Python · TensorFlow · Raspberry Pi · Arduino', dir: 'smart-home', items: [
    ['home-control.mp4', 'Controlling the home'],
    ['face-recognition.mp4', 'Face recognition'],
    ['eye-blink.mp4', 'Eye blink detection for the driver'],
    ['deck-s07-1.jpeg', 'System overview'],
    ['GP1.jpg', 'The hardware prototype'],
    ['GP2.png', 'Control dashboard'],
    ['10.jpg', 'Smart alarm'],
    ['GP4.png', 'Face access log'],
    ['2017-07-19_10-43-24.jpg', 'Unauthorised face alert, end to end'],
    ['deck-s10-2.jpeg', 'Raspberry Pi wiring']
  ] },
  { id: 'remontada', group: 'iti', from: [2021, 2], to: [2021, 3], title: 'Remontada', tech: 'Swift · iOS · REST API', dir: 'remontada', items: [
    ['remontada-demo.mp4', 'Demo on iPhone and iPad'],
    ['deck-s22-2.jpeg', 'Sports'],
    ['deck-s22-1.jpeg', 'Leagues'],
    ['deck-s22-4.jpeg', 'League events and teams'],
    ['deck-s22-3.jpeg', 'Team details']
  ] },
  { id: 'trip-tracker', group: 'iti', from: [2021, 3], to: [2021, 4], title: 'Trip Tracker', tech: 'Java · Android · Google Maps', dir: 'trip-tracker', items: [
    ['TT1.jpg', 'Upcoming trips and reminder'],
    ['TT2.jpg', 'Trips on the map'],
    ['deck-s21-3.jpeg', 'Trip details'],
    ['TT3.jpg', 'Menu']
  ] },
  { id: 'weather', group: 'iti', from: [2021, 7], to: [2021, 7], title: 'Weather Forecast', tech: 'Kotlin · Android · REST API', dir: 'weather-forecast', items: [
    ['deck-s23-2.jpeg', 'Current weather and forecast'],
    ['deck-s23-1.jpeg', 'Saved cities'],
    ['deck-s23-3.jpeg', 'Setting a weather alert']
  ] },
  { id: 'english-for-kids', group: 'uni', period: '2013 – 2017', title: 'English for Kids', tech: 'Java · Android', dir: 'cs/english-for-kids', items: [
    ['deck-s05-2.png', 'Main menu'],
    ['deck-s05-1.png', 'Fruits lesson'],
    ['deck-s05-3.png', 'Spelling game']
  ] }
];
