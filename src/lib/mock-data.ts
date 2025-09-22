import type { User, Ride } from "./types";

export const mockUsers: User[] = [
  { id: "user-1", name: "Alex Johnson", avatarUrl: "https://picsum.photos/seed/user1/100/100", avgRating: 4.8, totalReviews: 24 },
  { id: "user-2", name: "Maria Garcia", avatarUrl: "https://picsum.photos/seed/user2/100/100", avgRating: 4.9, totalReviews: 42 },
  { id: "user-3", name: "James Smith", avatarUrl: "https://picsum.photos/seed/user3/100/100", avgRating: 4.7, totalReviews: 18 },
  { id: "user-4", name: "Priya Patel", avatarUrl: "https://picsum.photos/seed/user4/100/100", avgRating: 5.0, totalReviews: 31 },
];

export const mockRides: Ride[] = [
  {
    id: "ride-1",
    driver: mockUsers[0],
    origin: "Dhaka",
    destination: "Chittagong",
    departureTime: new Date(new Date().getTime() + 2 * 60 * 60 * 1000), // 2 hours from now
    availableSeats: 3,
    price: 1200,
  },
  {
    id: "ride-2",
    driver: mockUsers[1],
    origin: "Sylhet",
    destination: "Dhaka",
    departureTime: new Date(new Date().getTime() + 4 * 60 * 60 * 1000), // 4 hours from now
    availableSeats: 2,
    price: 800,
  },
  {
    id: "ride-3",
    driver: mockUsers[2],
    origin: "Rajshahi",
    destination: "Khulna",
    departureTime: new Date(new Date().getTime() + 24 * 60 * 60 * 1000), // tomorrow
    availableSeats: 1,
    price: 1500,
  },
    {
    id: "ride-4",
    driver: mockUsers[3],
    origin: "Barisal",
    destination: "Dhaka",
    departureTime: new Date(new Date().getTime() + 3 * 24 * 60 * 60 * 1000), // 3 days from now
    availableSeats: 4,
    price: 950,
  },
    {
    id: "ride-5",
    driver: mockUsers[0],
    origin: "Chittagong",
    destination: "Cox's Bazar",
    departureTime: new Date(new Date().getTime() + 5 * 60 * 60 * 1000), // 5 hours from now
    availableSeats: 2,
    price: 500,
  },
    {
    id: "ride-6",
    driver: mockUsers[1],
    origin: "Dhaka",
    destination: "Mymensingh",
    departureTime: new Date(new Date().getTime() + 1.5 * 60 * 60 * 1000), // 1.5 hours from now
    availableSeats: 3,
    price: 300,
  },
];
