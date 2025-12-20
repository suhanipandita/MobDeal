# MobDeal

**MobDeal** is a modern, feature-rich mobile phone discovery platform that allows users to explore, search, and filter through a comprehensive dataset of smartphones. Built with performance and usability in mind, it provides detailed specifications and global pricing comparisons for the latest devices.

## Key Features

* **Smart Search:** Instantly search for phones by brand, model, or processor.
* **Advanced Filtering:** Granular filters for:
    * Price Range
    * Brand (Apple, Samsung, Xiaomi, etc.)
    * RAM & Storage
    * Processor Type
    * Battery Capacity
    * Screen Size
* **Global Pricing:** View and compare launch prices across different regions (India, USA, China, Dubai).
* **Detailed Specifications:** Deep dive into technical specs including Camera, Battery, Weight, and Launch Year.
* **Dynamic Sorting:** Sort devices by Newest releases or Price (Low to High / High to Low).
* **Responsive Design:** Fully optimized layout for desktop, tablet, and mobile devices.

## Tech Stack

* **Frontend Framework:** React (v18)
* **Language:** TypeScript
* **Build Tool:** Vite
* **Styling:** Tailwind CSS
* **Icons:** Lucide React
* **Routing:** React Router DOM
* **Backend / Database:** Supabase

## Project Structure

```bash
MobDeal/
├── src/
│   ├── components/         # Reusable UI components
│   │   ├── PhoneCard.tsx   # Individual phone display card
│   │   ├── Sidebar.tsx     # Filter sidebar implementation
│   │   └── ...
│   ├── pages/              # Page components
│   │   └── PhoneDetail.tsx # Detailed view for specific phones
│   ├── lib/
│   │   └── supabase.ts     # Supabase client configuration
│   ├── App.tsx             # Main application layout and logic
│   └── main.tsx            # Entry point
├── supabase/
│   └── migrations/         # SQL migration files for database setup
├── package.json            # Project dependencies
├── tailwind.config.js      # Tailwind CSS configuration
└── vite.config.ts          # Vite configuration
