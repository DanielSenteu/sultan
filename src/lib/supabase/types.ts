export type CarStatus = "draft" | "published" | "sold";
export type Condition = "Excellent" | "Good" | "Fair";
export type Transmission = "Automatic" | "Manual";
export type FuelType = "Petrol" | "Diesel" | "Hybrid" | "Electric";
export type DriveType = "2WD" | "4WD" | "AWD";
export type BodyType = "SUV" | "Sedan" | "Hatchback" | "Pick-up" | "Van" | "Coupe" | "Wagon";
export type Registration = "Local" | "Foreign Used" | "New";

export interface Car {
  id: string;
  title: string;
  make: string;
  model: string;
  year: number;
  price: number;
  mileage: number | null;
  condition: Condition | null;
  transmission: Transmission | null;
  fuel_type: FuelType | null;
  engine_size: string | null;
  color: string | null;
  seats: number | null;
  drive_type: DriveType | null;
  body_type: BodyType | null;
  registration: Registration | null;
  financing_available: boolean;
  description: string | null;
  status: CarStatus;
  featured: boolean;
  images: string[];
  created_at: string;
  updated_at: string;
}

export interface Database {
  public: {
    Tables: {
      cars: {
        Row: Car;
        Insert: Omit<Car, "id" | "created_at" | "updated_at"> & { id?: string; created_at?: string; updated_at?: string };
        Update: Partial<Omit<Car, "id" | "created_at" | "updated_at">>;
      };
    };
  };
}
