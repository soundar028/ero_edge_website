import { useEffect } from 'react';

// Sets the document title and meta description for each page.
export default function usePageMeta(title, description) {
  useEffect(() => {
    document.title = title;
    const tag = document.querySelector('meta[name="description"]');
    if (tag && description) tag.setAttribute('content', description);
  }, [title, description]);
}

export const asset = (path) => `${import.meta.env.BASE_URL}${path}`;
