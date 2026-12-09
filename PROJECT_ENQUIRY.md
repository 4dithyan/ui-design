# Project enquiry setup

Copy `.env.example` to `.env.local` and set `VITE_PROJECT_ENQUIRY_ENDPOINT` to your enquiry API URL. Restart Vite locally or rebuild the production site after setting it. This variable is public in the frontend bundle. Keep CRM and mail credentials on the server.

The form sends a JSON `POST`. The endpoint must validate and store the enquiry and then return a 2xx response with JSON `{"success":true}`. If the API is on another origin, configure it to allow the site origin through CORS. For an unavailable endpoint, failed request, or unconfirmed response, the form keeps the visitor’s answers available for retry.

The payload includes `selectedServices` with each service ID and label, `serviceAnswers` grouped by service and question ID, `business`, `budget`, `timeline`, `notes`, `contact` with name, email and phone, and `submittedAt` as an ISO timestamp. The API can also record its own receipt time. With one selected service, the project brief answer goes in `serviceAnswers`. With multiple selections, the shared project brief goes in `notes`. The `business` object is retained for compatibility.

Edit `src/components/enquiryQuestions.js` to add services or change their project brief question. Use stable service and question IDs because they become payload keys. A single-service enquiry uses the first applicable question for that service.
