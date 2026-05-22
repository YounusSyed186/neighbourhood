export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type UserRole = "guest" | "user" | "merchant" | "organizer" | "admin";
export type ApprovalStatus = "pending" | "approved" | "rejected" | "archived";
export type NewsletterStatus = "subscribed" | "unsubscribed" | "bounced";
export type ImportStatus = "uploaded" | "validating" | "ready" | "imported" | "failed";
export type AiJobStatus = "queued" | "running" | "succeeded" | "failed";

type Table<Row, Insert = Partial<Row>, Update = Partial<Row>> = {
  Row: Row;
  Insert: Insert;
  Update: Update;
  Relationships: [];
};

export type Database = {
  public: {
    Tables: {
      users: Table<{
        id: string;
        email: string;
        full_name: string | null;
        avatar_url: string | null;
        role: UserRole;
        suburb_id: string | null;
        onboarding_completed: boolean;
        created_at: string;
        updated_at: string;
      }>;
      categories: Table<{
        id: string;
        slug: string;
        name: string;
        group_name: "Services" | "Discovery";
        blurb: string | null;
        tagline: string | null;
        hero_image: string | null;
        nav_image: string | null;
        sort_order: number;
        created_at: string;
        updated_at: string;
      }>;
      suburbs: Table<{
        id: string;
        name: string;
        slug: string;
        state: string;
        postcode: string | null;
        hero_image: string | null;
        population: number | null;
        median_age: number | null;
        family_score: number | null;
        wellness_score: number | null;
        nightlife_score: number | null;
        safety_score: number | null;
        local_vibe: string | null;
        demographics_json: Json;
        top_interests_json: Json;
        facebook_groups_json: Json;
        schools_json: Json;
        hotspots_json: Json;
        embedding: string | null;
        created_at: string;
        updated_at: string;
      }>;
      semantic_tags: Table<{
        id: string;
        name: string;
        slug: string;
        type: string;
        category: string | null;
        description: string | null;
        created_at: string;
        updated_at: string;
      }>;
      merchants: Table<{
        id: string;
        owner_user_id: string | null;
        name: string;
        slug: string;
        description: string | null;
        short_description: string | null;
        category_id: string | null;
        suburb_id: string | null;
        verified: boolean;
        featured: boolean;
        trust_score: number;
        logo_url: string | null;
        hero_image_url: string | null;
        gallery_json: Json;
        website_url: string | null;
        instagram_url: string | null;
        facebook_url: string | null;
        phone: string | null;
        email: string | null;
        address: string | null;
        latitude: number | null;
        longitude: number | null;
        semantic_summary: string | null;
        metadata_json: Json;
        embedding: string | null;
        approval_status: ApprovalStatus;
        approved_at: string | null;
        created_at: string;
        updated_at: string;
      }>;
      merchant_tags: Table<{
        merchant_id: string;
        tag_id: string;
        created_at: string;
      }>;
      organizers: Table<{
        id: string;
        owner_user_id: string | null;
        name: string;
        slug: string;
        description: string | null;
        website_url: string | null;
        email: string | null;
        phone: string | null;
        approval_status: ApprovalStatus;
        created_at: string;
        updated_at: string;
      }>;
      events: Table<{
        id: string;
        organizer_id: string | null;
        parent_event_id: string | null;
        title: string;
        slug: string;
        description: string | null;
        event_type: string | null;
        suburb_id: string | null;
        merchant_id: string | null;
        start_date: string | null;
        end_date: string | null;
        featured_image: string | null;
        gallery_json: Json;
        ticket_url: string | null;
        is_featured: boolean;
        metadata_json: Json;
        approval_status: ApprovalStatus;
        embedding: string | null;
        created_at: string;
        updated_at: string;
      }>;
      offers: Table<{
        id: string;
        merchant_id: string;
        title: string;
        slug: string;
        description: string | null;
        coupon_code: string | null;
        start_date: string | null;
        expiry_date: string | null;
        featured_image: string | null;
        offer_type: string | null;
        is_featured: boolean;
        click_count: number;
        claim_count: number;
        metadata_json: Json;
        embedding: string | null;
        approval_status: ApprovalStatus;
        created_at: string;
        updated_at: string;
      }>;
      articles: Table<{
        id: string;
        title: string;
        slug: string;
        excerpt: string | null;
        content: string | null;
        featured_image: string | null;
        card_image: string | null;
        magazine_image: string | null;
        suburb_id: string | null;
        author_id: string | null;
        article_type: string | null;
        magazine_edition_id: string | null;
        magazine_page: number | null;
        magazine_page_end: number | null;
        magazine_section_number: number | null;
        seo_title: string | null;
        seo_description: string | null;
        metadata_json: Json;
        embedding: string | null;
        published_at: string | null;
        created_at: string;
        updated_at: string;
      }>;
      article_merchants: Table<{
        article_id: string;
        merchant_id: string;
        created_at: string;
      }>;
      article_events: Table<{
        article_id: string;
        event_id: string;
        created_at: string;
      }>;
      article_tags: Table<{
        article_id: string;
        tag_id: string;
        created_at: string;
      }>;
      magazine_editions: Table<{
        id: string;
        title: string;
        slug: string;
        cover_image: string | null;
        month: number;
        year: number;
        metadata_json: Json;
        published_at: string | null;
        created_at: string;
        updated_at: string;
      }>;
      ads: Table<{
        id: string;
        title: string;
        image_url: string | null;
        target_url: string | null;
        placement: string;
        start_date: string | null;
        end_date: string | null;
        click_count: number;
        impression_count: number;
        is_active: boolean;
        metadata_json: Json;
        created_at: string;
        updated_at: string;
      }>;
      newsletter_subscriptions: Table<{
        id: string;
        user_id: string | null;
        email: string;
        suburb_id: string | null;
        interests_json: Json;
        categories_json: Json;
        status: NewsletterStatus;
        created_at: string;
        updated_at: string;
      }>;
      interaction_events: Table<{
        id: string;
        user_id: string | null;
        anonymous_id: string | null;
        event_type: string;
        entity_type: string | null;
        entity_id: string | null;
        metadata_json: Json;
        created_at: string;
      }>;
      search_events: Table<{
        id: string;
        user_id: string | null;
        anonymous_id: string | null;
        query: string;
        suburb_id: string | null;
        results_count: number;
        clicked_result: Json | null;
        metadata_json: Json;
        created_at: string;
      }>;
      import_jobs: Table<{
        id: string;
        uploaded_by: string | null;
        import_type: string;
        file_name: string;
        status: ImportStatus;
        total_rows: number;
        valid_rows: number;
        invalid_rows: number;
        report_json: Json;
        created_at: string;
        updated_at: string;
      }>;
      import_job_rows: Table<{
        id: string;
        import_job_id: string;
        row_number: number;
        raw_json: Json;
        normalized_json: Json;
        errors_json: Json;
        created_at: string;
      }>;
      audit_logs: Table<{
        id: string;
        actor_user_id: string | null;
        action: string;
        entity_type: string;
        entity_id: string | null;
        metadata_json: Json;
        created_at: string;
      }>;
      ai_jobs: Table<{
        id: string;
        job_type: string;
        provider: string;
        model: string;
        entity_type: string | null;
        entity_id: string | null;
        status: AiJobStatus;
        input_json: Json;
        output_json: Json;
        error_message: string | null;
        started_at: string | null;
        finished_at: string | null;
        created_at: string;
        updated_at: string;
      }>;
    };
    Views: Record<string, never>;
    Functions: {
      is_admin: {
        Args: Record<string, never>;
        Returns: boolean;
      };
      current_user_owns_merchant: {
        Args: { target_merchant_id: string };
        Returns: boolean;
      };
      current_user_owns_organizer: {
        Args: { target_organizer_id: string };
        Returns: boolean;
      };
    };
    Enums: {
      user_role: UserRole;
      approval_status: ApprovalStatus;
      newsletter_status: NewsletterStatus;
      import_status: ImportStatus;
      ai_job_status: AiJobStatus;
    };
    CompositeTypes: Record<string, never>;
  };
};
