const { expect, test } = require("@playwright/test");

const BASE_URL = "https://eventhub.rahulshettyacademy.com";
const GMAIL_USER = { email: "noemi@test.com", password: "Albastru56@!" };

async function login(page) {
  await page.goto(`${BASE_URL}/login`);
  await page.getByPlaceholder("you@email.com").fill(GMAIL_USER.email);
  await page.getByLabel("Password").fill(GMAIL_USER.password);
  await page.locator("#login-btn").click();
   await expect(page.getByRole("link", { name: "Browse Events →" }),
  ).toBeVisible();

}


test("Eligible for refund", async  ({ page }) => {
await login(page);

// Step 2 — Book first event with 1 ticket (default)

// - Navigate to /events

await page.goto(`${BASE_URL}/events`);

// - Click Book Now on the very first event card (locate data-testid="event-card" → first → data-testid="book-now-btn")
await page.getByTestId("event-card").nth(1).getByTestId("book-now-btn").first().click();

// - Fill Full Name, Email (your email), Phone
await expect(page.locator('#ticket-count')).toHaveText('1');
await page.locator("#customerName").fill("Noemi");
await page.locator("#customer-email").fill("noemi@test.com");
await page.locator("#phone").fill("+91 98765 44210");


// - Click confirm button (.confirm-booking-btn)
await page.locator(".confirm-booking-btn").click();


// Step 3 — Navigate to booking detail

// - Click View My Bookings link

await page.getByRole('button', {name:"View My Bookings"}).click();

// - Assert URL is /bookings

await page.goto(`${BASE_URL}/bookings`);

// - Click the first View Details link

await page.getByRole('button', {name:"View Details"}).first().click();


// - Assert: text Booking Information is visible on the page

await expect(page.getByText("Booking Information")).toBeVisible();



// Step 4 — Validate booking ref

// - Read booking ref from page

const bookingref= await page.locator('span.font-mono.font-bold.text-indigo-600.bg-indigo-50.px-3.py-1.rounded-lg.text-sm').innerText();;

// - Read event title from h1
const eventTitle=await page.locator("h1").innerText();

// - Assert validation : "first character of booking ref equals first character of event title"

await expect (bookingref.charAt(0)).toBe(eventTitle.charAt(0));


// Step 5 — Check refund eligibility

// - Click the Check Refund Eligibility button

await page.getByTestId("check-refund-btn").click();

// - Assert: spinner element (#refund-spinner) is immediately visible

await expect(page.locator('#refund-spinner')).toBeVisible();

// - Assert: spinner is no longer visible within 6 seconds

await expect (page.locator("#refund-spinner")).not.toBeVisible({timeout:6000});



// Step 6 — Validate result

// - Locate result element by id #refund-result
// - Assert it is visible

await expect(page.locator("#refund-result")).toBeVisible();


// - Assert it contains text Eligible for refund
await expect(page.locator("#refund-result")).toContainText("Eligible for refund");

// - Assert it contains text Single-ticket bookings qualify for a full refund
await expect(page.locator("#refund-result")).toContainText(" Single-ticket bookings qualify for a full refund.");

});

test("Not eligible for refund", async ({ page }) =>  {

await login(page);

// Step 2 — Book first event with 3 tickets 

// - Navigate to /events

await page.goto(`${BASE_URL}/events`);

// - Click Book Now on the very first event card (locate data-testid="event-card" → first → data-testid="book-now-btn")
await page.getByTestId("event-card").nth(1).getByTestId("book-now-btn").first().click();

// - Fill Full Name, Email (your email), Phone
await expect(page.locator('#ticket-count')).toHaveText('1');

//click it twice and complete the form
await page.getByRole('button', {name:"+"}).click();
await page.getByRole('button', {name:"+"}).click();
await page.locator("#customerName").fill("Noemi");
await page.locator("#customer-email").fill("noemi@test.com");
await page.locator("#phone").fill("+91 98765 44210");

// - Click confirm button (.confirm-booking-btn)
await page.locator(".confirm-booking-btn").click();

// Step 3 — Navigate to booking detail

// - Click View My Bookings link

await page.getByRole('button', {name:"View My Bookings"}).click();

// - Assert URL is /bookings

await page.goto(`${BASE_URL}/bookings`);

// - Click the first View Details link

await page.getByRole('button', {name:"View Details"}).first().click();


// - Assert: text Booking Information is visible on the page

await expect(page.getByText("Booking Information")).toBeVisible();

// Step 4 — Validate booking ref

// - Read booking ref from page

const bookingref= await page.locator('span.font-mono.font-bold.text-indigo-600.bg-indigo-50.px-3.py-1.rounded-lg.text-sm').innerText();;

// - Read event title from h1
const eventTitle=await page.locator("h1").innerText();

// - Assert validation : "first character of booking ref equals first character of event title"

await expect (bookingref.charAt(0)).toBe(eventTitle.charAt(0));

// Step 5 — Check refund eligibility

// - Click the Check Refund Eligibility button

await page.getByTestId("check-refund-btn").click();

// - Assert: spinner element (#refund-spinner) is immediately visible

await expect(page.locator('#refund-spinner')).toBeVisible();

// - Assert: spinner is no longer visible within 6 seconds

await expect (page.locator("#refund-spinner")).not.toBeVisible({timeout:6000});


// Step 6 — Validate result (different assertions)


// - Assert it is visible
await expect(page.locator("#refund-result")).toBeVisible();

// - Assert result contains Not eligible for refund
await expect(page.locator("#refund-result")).toContainText("Not eligible for refund");

//Assert result contains Group bookings (3 tickets) are non-refundable
await expect(page.locator("#refund-result")).toContainText("Group bookings (3 tickets) are non-refundable");

});











    


    