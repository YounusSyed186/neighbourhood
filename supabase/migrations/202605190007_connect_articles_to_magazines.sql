-- Magazine sections are regular articles connected back to the edition they appear in.

alter table public.articles
  add column if not exists magazine_edition_id uuid references public.magazine_editions(id) on delete set null,
  add column if not exists magazine_page integer check (magazine_page is null or magazine_page > 0),
  add column if not exists magazine_section_number integer check (magazine_section_number is null or magazine_section_number > 0);

create index if not exists articles_magazine_edition_id_idx
  on public.articles(magazine_edition_id);

create index if not exists articles_magazine_order_idx
  on public.articles(magazine_edition_id, magazine_section_number, magazine_page);

update public.articles article
set
  magazine_edition_id = edition.id,
  magazine_page = coalesce(
    article.magazine_page,
    nullif(substring(article.content from 'Page: ([0-9]+)'), '')::integer
  )
from public.magazine_editions edition
where article.magazine_edition_id is null
  and article.article_type = 'magazine_section'
  and article.slug like 'magazine-' || edition.slug || '-%';
