export interface User {
  id: string;
  name: string;
  avatarUrl: string;
  avgRating: number;
  totalReviews: number;
}

export interface Review {
  id: string;
  author: Pick<User, "name" | "avatarUrl">;
  rating: number;
  comment: string;
  date: string;
}

export interface Ride {
  id: string;
  driver: User;
  origin: string;
  destination: string;
  departureTime: Date;
  availableSeats: number;
  price: number;
}
