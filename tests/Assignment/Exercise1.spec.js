const { test, expect } = require("@playwright/test");

const BASE_URL = "https://eventhub.rahulshettyacademy.com";
// ── Credentials ────────────────────────────────────────────────────────────────
const USER_EMAIL = "noemi@test.com"; // update email and password with your account
const USER_PASSWORD = "Albastru56@!";

async function login(page) {
  await page.goto(`${BASE_URL}/login`);
  await page.getByPlaceholder("you@email.com").fill(USER_EMAIL);
  await page.getByLabel("Password").fill(USER_PASSWORD);
  await page.locator("#login-btn").click();
  await expect(
    page.getByRole("link", { name: "Browse Events →" }),
  ).toBeVisible();
}
test("Playwright practice", async ({ page }) => {
  //     Step 1 — Login

  await login(page);

  // - Navigate to /login

  // - Fill email field (locate by placeholder you@email.com)

  // - Fill password field (locate by label Password)

  // - Click the login button (locate by id #login-btn)

  // - Assert: link with text Browse Events → is visible (confirms login success)

  // Step 2 — Create a new event
  await page.getByRole("button", { name: "Admin" }).click;
  await page.locator("a").filter({ hasText: "Manage Events" }).first().click();

  //Generate a unique event title using Test Event ${Date.now()} — store this in a variable, you will need it throughout the test
  // Unique title so we can find this exact card later
  const eventTitle = `Test Event ${Date.now()}`;
  await page.locator("#event-title-input").fill(eventTitle);
  await page
    .locator("#admin-event-form textarea")
    .fill("Playwright description");
  await page.getByLabel("City").fill("Bangalore");
  await page.getByLabel("Venue*").fill("Road1");
  await page.getByLabel("Event Date & Time").fill("2027-12-31T10:00");
  await page.getByLabel("Price ($)").fill("50");
  await page.getByLabel("Total Seats").fill("100");
  await page.locator("#add-event-btn").click();
  await expect(page.getByText("Event created!")).toBeVisible();

  // - Navigate to /admin/events

  // - Generate a unique event title using Test Event ${Date.now()} — store this in a variable, you will need it throughout the test

  // - Fill Title field (locate by id #event-title-input)

  // - Fill Description textarea (locate using #admin-event-form textarea)

  // - Fill City field (locate by label City)

  // - Fill Venue field (locate by label Venue)

  // - Fill Event Date & Time field (locate by label Event Date & Time) — use your futureDateValue() helper

  // - Fill Price ($) field (locate by label Price ($)) — use any number e.g. 100

  // - Fill Total Seats field (locate by label Total Seats) — use 50

  // - Click the submit button (locate by id #add-event-btn)

  // - Assert: toast message Event created! is visible



//   Step 3 — Find the event card and capture seats

// - Navigate to /events

// - Get all event cards (locate by data-testid="event-card")

// - Assert the first card is visible (confirms page loaded)

// - From all cards, filter for the one that contains your event title text

// - Assert the matched card is visible (timeout 5 seconds)

// - Read the seat count text from that card (locate element containing text seat, parse integer from its inner text) — store this as seatsBeforeBooking

await page.goto(`${BASE_URL}/event`)
//sa fie toate event-urile vizibile
const eventCards=await page.locator('#event-card');
await expect(page.locator(eventCards.first())).toBeVisible();

//alege cel care ma intereseaza
const targetCard=eventCards.filter({hasText:eventTitle}).first();
await expect(targetCard).toBeVisible({timeout:5000});


// Capture seat count before booking
  const seatsBeforeBooking=parseInt(await targetCard.getByText('seat').first().innerText());
  console.log(`Seats before booking: ${seatsBeforeBooking}`);


//   Step 4 — Start booking

// - On the matched event card, click the Book Now button (locate by data-testid="book-now-btn" inside the card)
// await page.locator("[data-testid='book-now-btn']").first().click();
await page.getByTestId("book-now-btn").first().click();




// Step 5 — Fill booking form

// - Assert: element with id #ticket-count has text 1 (default quantity)

await expect(page.locator("#ticket-count")).toHaveText('1');


// - Fill Full Name (locate by label Full Name)
await page.getByLabel('Full Name').fill('Noemi');

// - Fill Email (locate by id #customer-email)
await page.locate('#customer-email').fill('noemi.test@gmail.com');

// - Fill Phone (locate by placeholder +91 98765 43210)
await page.getByPlaceholder('+91 98765 43210').fill("+91 98765 43210");

// - Click the confirm button (locate by CSS class .confirm-booking-btn)
await page.locate('.confirm-booking-btn').click();




// Step 6 — Verify booking confirmation

// - Locate the booking reference element (locate by CSS class .booking-ref, take .first())

await expect(page.locate(".booking-ref").first()).toBeVisible();


// - Assert it is visible

// - Read its inner text, trim it — store as bookingRef

// Verify event title also appears in the same card
await expect(page.locator('#booking-card').first()).toContainText(eventTitle);


// Step 7 — Verify in My Bookings

// - Click the link View My Bookings
await page.getByRole('button', {name:"View My Bookings"}).click();

// - Assert: URL is BASE_URL/bookings

await page.goto(`${BASE_URL}/bookings`);

// - Get all booking cards (locate by id #booking-card)
// - Assert the first booking card is visible
await expect(page.locator('#event-card').first()).toBeVisible();



// - Filter booking cards for the one that contains an element with class .booking-ref matching your bookingRef text

const updatedCard=eventCards.filter({name:eventTitle}).first();


// - Assert that matched card is visible
await expect (updatedCard).toBeVisible();


// - Assert that matched card contains your eventTitle text


// Step 8 — Verify seat reduction

// - Navigate back to /events

await page.goto(`${BASE_URL}/events`);

// - Assert the first event card is visible
await expect(page.locator('#event-card').first()).toBeVisible();

// - Filter cards again using hasText: eventTitle
const cardUpdated=eventCards.filter({hasText:eventTitle}).first();

// - Assert the card is visible
await expect (cardUpdated).toBeVisible();


// - Read the seat count text again (same as Step 3) — store as seatsAfterBooking

//returnează textul vizibil al unui element
const seatsAfterBooking=parseInt(await cardUpdated.getByText('seat').first().innerText());
console.log(`Seats after booking: ${seatsAfterBooking}`);


// - Assert: seatsAfterBooking === seatsBeforeBooking - 1

expect(seatsAfterBooking).toBe(seatsBeforeBooking - 1);



});

test("Play", async ({ page }) => {});
