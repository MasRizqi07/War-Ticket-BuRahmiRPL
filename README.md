# War Ticket - Concert Booking Platform

A modern, responsive concert ticket booking platform built with Next.js 16, React 19, and TypeScript.

## Features

- 🎫 Concert ticket booking and management
- 👤 User registration and authentication (frontend demo)
- 💳 Payment processing simulation
- 📊 Admin dashboard with analytics
- 🎨 Modern dark UI with amber accents
- 📱 Fully responsive design
- 🔍 Search and filter concerts
- 🎭 Real-time seat availability simulation

## Tech Stack

- **Frontend**: Next.js 16, React 19, TypeScript
- **Styling**: Tailwind CSS, Radix UI
- **Charts**: Recharts
- **Fonts**: Inter, Space Grotesk
- **Icons**: Lucide React
- **Validation**: Zod
- **Analytics**: Vercel Analytics

## Getting Started

### Prerequisites

- Node.js 18+
- npm, yarn, or pnpm

### Installation

1. Clone the repository:
```bash
git clone https://github.com/MasRizqi07/War-Ticket-BuRahmiRPL.git
cd War-Ticket-BuRahmiRPL
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Copy environment variables:
```bash
cp .env.local.example .env.local
```

4. Update `.env.local` with your configuration:
```env
# Database
DATABASE_URL="postgresql://username:password@localhost:5432/war_ticket"

# Authentication
NEXTAUTH_SECRET="your-secret-key-here"
NEXTAUTH_URL="http://localhost:3000"

# Payment Gateway
MIDTRANS_SERVER_KEY="your-server-key"
MIDTRANS_CLIENT_KEY="your-client-key"

# Email Service
EMAIL_SERVER_HOST="smtp.gmail.com"
EMAIL_SERVER_PORT="587"
EMAIL_SERVER_USER="your-email@gmail.com"
EMAIL_SERVER_PASSWORD="your-app-password"
```

5. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
├── app/                    # Next.js app directory
│   ├── admin/             # Admin dashboard pages
│   ├── concerts/          # Concert listing and detail pages
│   ├── login/             # Authentication pages
│   ├── payment/           # Payment flow
│   └── ...
├── components/            # Reusable React components
│   ├── ui/               # shadcn/ui components
│   └── ...
├── lib/                  # Utility functions and data
├── hooks/                # Custom React hooks
├── styles/               # Global styles
└── public/               # Static assets
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Key Features

### User Flow
1. **Browse Concerts**: Search and filter available concerts
2. **Register/Login**: Create account or sign in
3. **Select Tickets**: Choose concert and ticket tier
4. **Payment**: Enter details and complete booking
5. **Confirmation**: Receive e-ticket and booking confirmation

### Admin Features
- Dashboard with key metrics
- Sales analytics and charts
- Transaction monitoring
- Concert management (demo data)

## Development Notes

### Current Limitations
- **Demo Mode**: All data is hardcoded for demonstration
- **No Backend**: Missing API routes and database integration
- **Mock Payments**: Payment processing is simulated
- **No Authentication**: Real user authentication not implemented

### Future Enhancements
- [ ] Backend API with database
- [ ] Real authentication system
- [ ] Payment gateway integration
- [ ] Email notifications
- [ ] Seat selection interface
- [ ] Real-time inventory management
- [ ] Mobile app

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and linting
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Contact

For questions or support, please open an issue on GitHub.