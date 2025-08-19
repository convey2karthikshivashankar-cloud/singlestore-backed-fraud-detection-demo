# **App Name**: FraudView

## Core Features:

- Real-time Metrics: Display real-time metrics for total transactions, flagged transactions, and suspicious activity ratio.
- Live Transaction Feed: Display a continuously updating live transaction feed with key details like transaction ID, user ID, amount, timestamp, location, and a color-coded risk score indicator.
- Transaction Details Panel: Provide a detailed view of each transaction, including key details, risk score, and actions (flag/approve) based on risk level.
- Similarity Search Results: Display similar transactions retrieved from SingleStore using vector similarity search.
- Backend API Layer: Simple backend API as a proxy to SingleStore to protect credentials
- Database Integration: Handle SingleStore database connectivity.

## Style Guidelines:

- Primary color: Deep blue (#1E3A8A) to convey trust and security.
- Background color: Dark gray (#121212) to highlight data and reduce eye strain.
- Accent color: Bright green (#34D399) for positive indicators and key actions.
- Body and headline font: 'Inter' (sans-serif) for a modern, machined, objective look; suitable for all text.
- Use clear, minimalist icons to represent data points and actions.
- Implement a responsive layout that adapts to both desktop and tablet views, ensuring data is clearly presented on different screen sizes.
- Subtle animations when new transactions appear in the live feed to provide a sense of real-time activity.