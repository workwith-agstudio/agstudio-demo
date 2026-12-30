# AG Studio

A responsive four-page interior design website for AG Studio. The site presents a home page, project portfolio, studio services, and contact enquiry form using plain HTML, CSS and JavaScript.

## Preview

Open `index.html` directly in a modern browser. A build process or local server is not required.

For a live deployment, upload the complete project folder while keeping the file and asset paths unchanged.

## Pages

- `index.html` - Studio introduction and design values
- `projects.html` - Filterable portfolio with project details
- `services.html` - Services, studio approach and design process
- `contact.html` - Enquiry form and location map

## Project structure

- `styles.css` - Shared typography, layout, colours and responsive styles
- `script.js` - Navigation, project gallery, filters, contact actions and form behaviour
- `config.js` - Studio contact details, map settings and enquiry endpoint
- `assets/logo.svg` - AG Studio monogram
- `assets/images/` - Hero and project photography

## Customisation

Update `config.js` before publishing with real studio details. Set `demoMode` to `false` only after verifying the phone number, email address, WhatsApp number, Instagram profile and map location.

The enquiry form validates its fields and currently remains in demo mode by default. Demo submissions are not sent or saved. For live submissions, provide an HTTPS endpoint through `enquiryEndpoint` and confirm that the receiving service is able to accept JSON.

Project cards in `projects.html` store their name, category, location, area, style, year and description as card data. Their associated image can be replaced in the `assets/images/` folder or in the project card markup.

## Map

The contact page uses Google Maps to show the configured city or address. In demo mode, the map is illustrative and should not be treated as a verified office location. Set `mapQuery` for a specific place or address and add an approved `map` link when real location details are available.

An internet connection is required to display the map.

## Photography

The website includes local project images and uses external fallback images where configured. Photography is reference material for the displayed design concepts and does not represent completed client work.

Image sources:

- Hero: [Pexels](https://www.pexels.com/photo/modern-indian-living-room-with-sheesham-wood-accents-33559373/)
- Aangan Residence: [Pexels](https://www.pexels.com/photo/luxurious-living-room-in-kashmir-home-interior-34623004/)
- Ivory Apartment: [Unsplash](https://images.unsplash.com/photo-1600210492493-0946911123ea)
- Olive Room: [Unsplash](https://images.unsplash.com/photo-1517248135467-4c7edcad34c4)

Photography must be used according to the [Pexels license](https://www.pexels.com/license/) and [Unsplash license](https://unsplash.com/license).
