export interface Proposal {
  id: string;
  user_input: string;
  venue_name: string | null;
  location: string | null;
  estimated_cost: string | null;
  why_it_fits: string | null;
  status: "pending" | "completed" | "failed";
  is_saved: boolean;
  rating: number | null;
  created_at: string;
}

export interface ProposeRequest {
  user_input: string;
}
