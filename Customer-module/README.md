# TransportHub Customer Module (React + Vite)

Customer frontend converted from Next.js to React + Vite. Folder organization follows the Transporter module:
`component`, `layouts`, `pages`, `routes`, `services`, and `store`.

## 1. Requirements

- Node.js 20 or newer
- TransportHub Common_Backend running on port 5000

## 2. Run the project

Open a terminal in this folder and run:

```bash
npm install
```

Copy `.env.example` to `.env` and keep:

```env
VITE_API_URL=http://localhost:5000
```

Start React:

```bash
npm run dev
```

Open:

```text
http://localhost:5175
```

## 3. Folder structure

```text
src/
|-- component/
|   |-- navbar/
|   |   |-- Navbar.jsx
|   |   |-- PublicHeader.jsx
|   |   `-- PublicFooter.jsx
|   `-- sidebar/
|       `-- sidebar.jsx
|
|-- layouts/
|   `-- CustomerLayout.jsx
|
|-- pages/
|   |-- login/
|   |-- dashboard/
|   |   |-- Dashboard.jsx
|   |   |-- DashboardCards.jsx
|   |   `-- RecentBookings.jsx
|   |-- book/
|   |-- orders/
|   |-- live_Tracking/
|   |-- profile/
|   |-- addresses/
|   |-- notifications/
|   |-- settings/
|   |-- about/
|   |-- services/
|   |-- contact/
|   `-- LandingPage.jsx
|
|-- routes/
|   |-- CustomerRoutes.jsx
|   `-- ProtectedRoute.jsx
|
|-- services/
|   |-- api.js
|   `-- customer.service.js
|
|-- store/
|   `-- customer.store.js
|
|-- App.jsx
|-- App.css
|-- index.css
`-- main.jsx
```

## 4. What each main folder does

- `component`: Reusable parts like navbar, sidebar, public header and footer.
- `layouts`: Common page layout. Customer pages display inside this layout.
- `pages`: Each folder contains the page for that customer feature.
- `routes`: URL paths and login protection.
- `services`: Backend API connection and customer API functions.
- `store`: Customer login information shared between pages.
- `App.jsx`: Loads the customer routes.
- `main.jsx`: Starts the React application and loads CSS.

## 5. Backend connection

The original customer API paths and backend response format are preserved. The API uses Axios with `withCredentials: true`, so the HTTP-only `customerToken` cookie is sent with requests.

Customer API paths include:

- `POST /api/registerCustomer`
- `POST /api/loginCustomer`
- `POST /api/customer/logout`
- `POST /api/customer/forgot-password`
- `POST /api/customer/reset-password`
- `POST /api/contact`
- `POST /api/createBooking`
- `GET/PUT /api/customer/profile`
- `GET/POST /api/customer/addresses`
- `PUT/DELETE /api/customer/addresses/:address_id`
- `GET /api/customer/bookings`
- `GET /api/customer/bookings/:booking_id`
- `PATCH /api/customer/bookings/:booking_id/cancel`
- `GET /api/customer/notifications`
- `PATCH /api/customer/notifications/:notification_id/read`

Make sure the backend CORS allowlist includes `http://localhost:5175` and credentials are enabled.

## 6. Important

- This is now a React + Vite project; Next.js files and routing are not required.
- Existing customer page designs and backend endpoint paths were kept.
- The dashboard's cards and recent bookings are separate components.
- No backend files or database tables are changed by this frontend conversion.
