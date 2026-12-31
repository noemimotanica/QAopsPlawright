const base = require("@playwright/test");
const { expect } = base;

const BASE_URL = "https://eventhub.rahulshettyacademy.com/login";
const API_URL = "https://api.eventhub.rahulshettyacademy.com/api/";

const credentials = { email: "noemi@test.com", password: "Albastru56@!" };

exports.custom = base.test.extend({
  // Task 1: UI login fixture — returns an already-authenticated page

  //the first fixture
  loginPage: async ({ browser }, use) => {
    const contextAPI = await browser.newContext();
    const page = await contextAPI.newPage();
    await page.goto(`${BASE_URL}`);
    await page.getByPlaceholder("you@email.com").fill(credentials.email);
    await page.getByLabel("Password").fill(credentials.password);
    await page.getByRole("button", { name: "Sign In" }).click();
    await expect(page.getByText("Browse Events →")).toBeVisible();

    //to be able to use it
    await use(page);

    //to clear
    await contextAPI.close();
  },
  // Task 2: API event-creation fixture — returns the created event's data

  createEvent: async ({ playwright }, use) => {
    const apiContext = await playwright.request.newContext({
      baseURL: API_URL,
    });
    // confirmed response shape: { success, token, user: { id, email } }
    const loginRes = await apiContext.post("auth/login", { data: credentials });
    const { token } = await loginRes.json();

    const eventPayload = {
      title: "Dilli Diwali Mela ${Date.now()",
      description:
        "Celebrate the Festival of Lights at the grandest Diwali Mela in North India. Enjoy 200+ stalls of artisanal crafts, street food, folk performances, fireworks, and cultural showcases spanning three vibrant evenings.",
      category: "Festival",
      venue: "Pragati Maidan Exhibition Grounds",
      eventDate: "2027-10-20T17:00:00.000Z",
      city: "Delhi",
      price: 300,
      totalSeats: 10000,
      availableSeats: 8,
      imageUrl:
        "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?w=800",
    };

    const createRes = await apiContext.post("events", {
      data: eventPayload,
      headers: { Authorization: `Bearer ${token}` },
    });

    expect(createRes.ok()).toBeTruthy();
    const event = (await createRes.json()).data;
    // const body = await createRes.json();
    // const event = body.data; // event object is nested under "data"

    await use(event);

   // teardown — clean up the event after the test finishes
    await apiContext.delete(`events/${event.id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    await apiContext.dispose();
  },
});

//permite fisierului sa fie exportat
exports.expect = expect;
