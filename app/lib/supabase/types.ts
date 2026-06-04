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
  suburb_id: string | null;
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

export type Suburb = {
  id: string;
  slug: string;
  name: string;
  state: string;
  postcode: string | null;
  latitude: number | null;
  longitude: number | null;
  is_active: boolean;
  created_by: string | null;
  created_at: string;
  updated_at: string;
};

export type BusinessCategory = {
  id: string;
  slug: string;
  name: string;
  description: string | null;
  icon: string | null;
  color: string | null;
  sort_order: number;
  is_active: boolean;
  created_by: string | null;
  created_at: string;
  updated_at: string;
};

export type BusinessSubcategory = {
  id: string;
  category_id: string;
  slug: string;
  name: string;
  description: string | null;
  sort_order: number;
  is_active: boolean;
  created_by: string | null;
  created_at: string;
  updated_at: string;
};

export type Business = {
  id: string;
  slug: string;
  business_name: string;
  category_id: string;
  subcategory_id: string | null;
  suburb_id: string | null;
  contact_name: string | null;
  mobile: string | null;
  email: string | null;
  website_url: string | null;
  facebook_url: string | null;
  instagram_url: string | null;
  linkedin_url: string | null;
  address_line_1: string | null;
  address_line_2: string | null;
  description: string | null;
  logo_url: string | null;
  cover_image_url: string | null;
  tags: string[];
  sponsor: boolean;
  status: Status;
  created_by: string;
  created_at: string;
  updated_at: string;
};

export type BusinessEventMapping = {
  id: string;
  business_id: string;
  event_id: string;
  sort_order: number;
  created_by: string;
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
      suburbs: {
        Row: Suburb;
        Insert: Partial<Suburb> & Pick<Suburb, "slug" | "name" | "state">;
        Update: Partial<Suburb>;
      };
      business_categories: {
        Row: BusinessCategory;
        Insert: Partial<BusinessCategory> & Pick<BusinessCategory, "slug" | "name">;
        Update: Partial<BusinessCategory>;
      };
      business_subcategories: {
        Row: BusinessSubcategory;
        Insert: Partial<BusinessSubcategory> & Pick<BusinessSubcategory, "category_id" | "slug" | "name">;
        Update: Partial<BusinessSubcategory>;
      };
      businesses: {
        Row: Business;
        Insert: Partial<Business> & Pick<Business, "slug" | "business_name" | "category_id" | "created_by">;
        Update: Partial<Business>;
      };
      business_event_mappings: {
        Row: BusinessEventMapping;
        Insert: Partial<BusinessEventMapping> & Pick<BusinessEventMapping, "business_id" | "event_id" | "created_by">;
        Update: Partial<BusinessEventMapping>;
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};
