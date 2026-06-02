export type Status = "draft" | "published" | "archived";

export type UserRow = {
  id: string;
  email: string;
  full_name: string | null;
  role: "admin" | "editor";
  is_active: boolean;
  last_login_at: string | null;
  created_at: string;
  updated_at: string;
};

export type EventCategory = {
  id: string;
  slug: string;
  name: string;
  description: string | null;
  icon: string | null;
  color: string | null;
  sort_order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
};

export type EventRow = {
  id: string;
  event_category_id: string | null;
  slug: string;
  name: string;
  description: string | null;
  suburb: string | null;
  venue_name: string | null;
  venue_address: string | null;
  start_at: string | null;
  end_at: string | null;
  entered_by: string | null;
  source: string | null;
  tags: string[];
  website_url: string | null;
  image_url: string | null;
  status: Status;
  published_at: string | null;
  created_at: string;
  updated_at: string;
};

export type EventGroup = {
  id: string;
  slug: string;
  name: string;
  description: string | null;
  cover_image_url: string | null;
  starts_at: string | null;
  ends_at: string | null;
  status: Status;
  published_at: string | null;
  created_at: string;
  updated_at: string;
};

export type EventMapping = {
  id: string;
  event_group_id: string;
  event_id: string;
  sort_order: number;
  created_at: string;
};

export type Database = {
  public: {
    Tables: {
      users: {
        Row: UserRow;
        Insert: Partial<UserRow> & Pick<UserRow, "id" | "email">;
        Update: Partial<UserRow>;
      };
      event_categories: {
        Row: EventCategory;
        Insert: Partial<EventCategory> & Pick<EventCategory, "slug" | "name">;
        Update: Partial<EventCategory>;
      };
      events: {
        Row: EventRow;
        Insert: Partial<EventRow> & Pick<EventRow, "slug" | "name">;
        Update: Partial<EventRow>;
      };
      event_groups: {
        Row: EventGroup;
        Insert: Partial<EventGroup> & Pick<EventGroup, "slug" | "name">;
        Update: Partial<EventGroup>;
      };
      event_mappings: {
        Row: EventMapping;
        Insert: Partial<EventMapping> & Pick<EventMapping, "event_group_id" | "event_id">;
        Update: Partial<EventMapping>;
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};
