# Assignment 2 — Personal Portfolio API

**Zhambyl Danial, SE-2509**

My goal was to build an Express API for managing portfolio profiles and keep the HTTP requests separate from the code that stores the data.

## 1. Project setup

I created the project with `npm init -y` and installed Express with `npm install express`. To run it from a fresh copy, open the project folder and run these commands with Node.js 18 or later.

```sh
npm ci
npm start
```

![Clean installation and installed Express version](screenshots/setup.png)

## 2. Express server

I added `express.json()` before the routes so the controllers can read JSON requests. The server listens at `http://localhost:3000`.

![Server starting on port 3000](screenshots/server.png)

## 3. MVC structure

The [model](models/profileModel.js) stores profiles in an array and assigns IDs. The [controller](controllers/profileController.js) calls the model and returns JSON. Restarting the server clears the array.

![Project folders and JavaScript files](screenshots/mvc.png)

## 4. Profile routes

I mounted an `express.Router()` at `/api/profiles`. The router checks the ID once for all three routes that use `:id`.

<details>
<summary>Route definitions in profileRoutes.js</summary>

![Profile router and ID validation](screenshots/routes.png)

</details>

## 5. Profile management

| Method | Endpoint | Successful response |
| --- | --- | --- |
| GET | `/api/profiles` | `200` All profiles as an array |
| GET | `/api/profiles/:id` | `200` One profile |
| POST | `/api/profiles` | `201` New profile with its ID |
| PUT | `/api/profiles/:id` | `200` Updated profile with the same ID |
| DELETE | `/api/profiles/:id` | `200` A deletion message |

For POST and PUT, send `application/json` with `name`, `email`, `title` (professional title) and `bio` (biography). PUT replaces the full profile. If the optional `skills` array is omitted, it defaults to `[]`.

<details>
<summary>CRUD operations in profileController.js</summary>

![Controller functions for all five endpoints](screenshots/crud.png)

</details>

## 6. Validation and error handling

I used the same middleware for POST and PUT. It rejects blank fields, invalid email addresses and invalid skills. Bad input or malformed JSON returns `400`. A missing profile and an unknown route both return `404`, with different messages. The error handler in `app.js` logs unexpected errors and sends a generic `500` response.

<details>
<summary>Input checks in validateProfile.js</summary>

![Validation before creating or updating a profile](screenshots/validation.png)

</details>

<details>
<summary>Central error handler in app.js</summary>

![JSON parser, router and error handlers](screenshots/app.png)

</details>

## 7. Postman tests

I ran the [Postman collection](Portfolio.postman_collection.json) in order. The first request saves the new ID for the following requests. All 24 checks passed across 12 requests.

![Postman CLI results for all 12 requests](screenshots/collection.png)

<details>
<summary>POST — Create a profile (201)</summary>

![New profile with ID 1](screenshots/create.png)

</details>

<details>
<summary>GET — List all profiles (200)</summary>

![Array containing the new profile](screenshots/list.png)

</details>

<details>
<summary>GET — Find profile 1 (200)</summary>

![One profile returned by ID](screenshots/get.png)

</details>

<details>
<summary>PUT — Change the title, bio and skills (200)</summary>

![Updated profile with the original ID](screenshots/update.png)

</details>

<details>
<summary>PUT — Reject an invalid email (400)</summary>

![Email address without an @ sign](screenshots/bad-email.png)

</details>

<details>
<summary>GET — Check that the saved email stayed intact (200)</summary>

![Profile after the rejected update](screenshots/recheck.png)

</details>

<details>
<summary>DELETE — Remove profile 1 (200)</summary>

![Profile deleted confirmation](screenshots/delete.png)

</details>

<details>
<summary>GET — Look up the deleted profile (404)</summary>

![Profile not found](screenshots/missing.png)

</details>

<details>
<summary>POST — Omit the biography (400)</summary>

![Bio is required](screenshots/no-bio.png)

</details>

<details>
<summary>POST — Send JSON with a trailing comma (400)</summary>

![Invalid JSON response](screenshots/json.png)

</details>

<details>
<summary>GET — Use a nonnumeric ID (400)</summary>

![Invalid profile ID](screenshots/bad-id.png)

</details>

<details>
<summary>GET — Request an unknown route (404)</summary>

![Route not found](screenshots/unknown.png)

</details>

<details>
<summary>Separate test — Simulate a model error (500)</summary>

I made `getAll()` throw an error in a separate test process. Postman received only the error message, without the stack trace.

![Internal server error returned as JSON](screenshots/internal.png)

</details>

## Reflection

I tested one profile from creation to deletion. The most useful check was reading it again after a failed PUT. The `400` told me the server rejected the email. The next GET confirmed that the previous address was still there.
