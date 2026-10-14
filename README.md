# Eventful - Event Booking App

Fully type-safe Event Management application called **Eventful** developed using React, TypeScript, and Next.js.

The app is designed to handle the booking of small and medium-sized events, focusing on speed, efficiency, and user-friendliness. Eventful features a fully responsive design optimized for mobile devices.

For safety reasons, only users with a valid Clerk account set to `admin: true` can create events and upload images. Feel free to reach out to me if you want to test the full functionality of the app.

## Live Demo

- **Website:** [eventful-jade.vercel.app](https://eventful-jade.vercel.app/)

![Eventful Application Preview](https://res.cloudinary.com/dvmpzbywp/image/upload/v1716813684/portfolio/img/projects/eventful/xwpfmfucfroajo14yenj.png)

## Features

- **Scalable Backend:** Leverages Vercel Server Actions to communicate directly with a MongoDB instance, ensuring high speed and efficiency.
- **Secure Authentication & Payments:** Uses webhooks to manage user authentication and authorization with Clerk and payment processing with Stripe.
- **Event Lifecycle & Management:** Implements full CRUD functionality to handle creating, updating, viewing, and deleting events with category filters and search.
- **Responsive UI & Dark Mode:** Built with Tailwind CSS and Radix UI primitives for an accessible, theme-toggleable experience across desktop and mobile.

## Tech Stack

- **Framework:** Next.js (App Router)
- **Frontend:** React, TypeScript, Tailwind CSS, Radix UI
- **Authentication:** Clerk
- **Database:** MongoDB & Mongoose
- **Payments:** Stripe
- **File Storage:** UploadThing
- **Validation:** Zod & React Hook Form

## Getting Started

### Prerequisites

Ensure you have Node.js 18+ and npm installed on your machine.

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/HITMANSHU07/eventful-booking-app.git
   cd eventful-booking-app
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure environment variables in a `.env.local` file:
   ```env
   NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
   CLERK_SECRET_KEY=
   NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
   NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
   MONGODB_URI=
   UPLOADTHING_SECRET=
   UPLOADTHING_APP_ID=
   STRIPE_SECRET_KEY=
   STRIPE_WEBHOOK_SECRET=
   NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=
   ```

4. Run the development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Author

- [Himanshu Kumar](https://github.com/HITMANSHU07)

