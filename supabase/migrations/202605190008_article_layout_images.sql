-- Magazine articles need separate artwork for directory cards and printed-page layouts.
-- The card image is used in grid/list views. The magazine image is used for full
-- page/spread style previews inside an edition.

alter table public.articles
  add column if not exists card_image text,
  add column if not exists magazine_image text,
  add column if not exists magazine_page_end integer check (
    magazine_page_end is null
    or (
      magazine_page_end > 0
      and (
        magazine_page is null
        or magazine_page_end >= magazine_page
      )
    )
  );

update public.articles
set card_image = featured_image
where article_type = 'magazine_section'
  and card_image is null
  and featured_image is not null;

update public.articles
set magazine_image = featured_image
where article_type = 'magazine_section'
  and magazine_image is null
  and featured_image is not null;

create index if not exists articles_magazine_page_range_idx
  on public.articles(magazine_edition_id, magazine_page, magazine_page_end);
