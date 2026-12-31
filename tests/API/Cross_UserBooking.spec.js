const { test, expect } = require("@playwright/test");

//request used for API
const BASE_URL = "https://eventhub.rahulshettyacademy.com";
const API_URL = "https://api.eventhub.rahulshettyacademy.com/api";
const EMAIL1 = { email: "noemi@test.com", password: "Albastru56@!" }; //yahoo user
const EMAIL2 = { email: "noemi06@test.com", password: "Albastru89@" }; //gmail user

async function loginSuccessful(page) {
  await page.goto(`${BASE_URL}/login`);
  await page.getByPlaceholder("you@email.com").fill(EMAIL2.email);
  await page.getByLabel("Password").fill(EMAIL2.password);
  await page.getByRole("button", { name: "Sign In" }).click();
  await expect(page.getByText("Browse Events →")).toBeVisible();
}

test("email1 user sees Access Denied when viewing email2 user booking", async ({
  page, request 
}) => {
  // Step 1 — Login as Yahoo user via API  -

  // - Use request.post() to call POST /api/auth/login - (Refer below API Doc link to construct )- https://api.eventhub.rahulshettyacademy.com/api/docs/#/Auth/post_
  // auth_login)

  // - Pass { email, password } as the request body under the data key
  const logResponse = await request.post(`${API_URL}/auth/login`, {
    data: { email: EMAIL1.email, password: EMAIL1.password },
  });
  // - Assert the response is OK (loginRes.ok() is truthy)
  expect(logResponse.ok()).toBeTruthy();

  // - Parse the JSON response and extract token — you will use this for all subsequent API calls

  //din obiectul primit ia proprietatea token
  const { token } = await logResponse.json();

  // Step 2 — Fetch events via API to get a valid event ID

  // - Use request.get() to call GET /api/events - (Refer below API Doc link to construct )- https://api.eventhub.rahulshettyacademy.com/api/docs/#/Events/get_events)
  // - Pass Authorization: Bearer <token> in the request headers
  const eventsResponse = await request.get(`${API_URL}/events`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  // - Assert the response is OK
  expect(eventsResponse.ok()).toBeTruthy();

  // - Parse the JSON, read data[0].id — store this as eventId

  const eventsData = await eventsResponse.json();
  const eventId = eventsData.data[0].id;

  // Step 3 — Create a booking via API as Yahoo user

  // - Use request.post() to call POST /api/bookings  - (Refer below API Doc link to construct )-

  // https://api.eventhub.rahulshettyacademy.com/api/docs/#/Bookings/post_bookings

   // - Pass the booking payload in data:

  // - eventId — from Step 2

  // - customerName — any name e.g. 'Yahoo User'

  // - customerEmail — Yahoo user's email

  // - customerPhone — any 10-digit number

  // - quantity — 1

   // - Pass Authorization: Bearer <token> in headers
  const bookingsResp = await request.post(`${API_URL}/bookings`, {
    headers: { Authorization: `Bearer ${token}` },
    data: { eventId,
        customerName:'Noemi',
        customerEmail:'noemi@test.com',
        customerPhone:'4547338574',
        quantity:1,
    },
  });

  // - Assert the response is OK
  expect(bookingsResp.ok()).toBeTruthy();

  // - Parse the JSON and extract data.id — store as yahooBookingId
  const bookingData=await bookingsResp.json();
  const yahooBookingId=bookingData.data.id;

  console.log(`Yahoo booking created via API. ID: ${yahooBookingId}`);
 
  //STEP 4 -gmail user
  await loginSuccessful(page);

//   Step 5 — Navigate to Yahoo's booking URL as Gmail user

// - Navigate directly to /bookings/${yahooBookingId}

// - Pass { waitUntil: 'networkidle' } as the navigation option so the page fully resolves before asserting

await page.goto(`${BASE_URL}/bookings/${yahooBookingId}`, { waitUntil: 'networkidle' })

// Step 6 — Validate Access Denied

// - Assert text Access Denied is visible
await expect (page.getByText('Access Denied')).toBeVisible();

// - Assert text You are not authorized to view this booking is visible
await expect (page.getByText('You are not authorized to view this booking')).toBeVisible()

});
