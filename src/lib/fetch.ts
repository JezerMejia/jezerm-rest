import { PUBLIC_WP_BASE_URL, PUBLIC_WP_USER, PUBLIC_WP_API_KEY } from "$env/static/public";

export const WP_REST_API = `${PUBLIC_WP_BASE_URL}/wp-json/wp/v2/`;

export function baseFetch(base_url: string) {
  return fetch(base_url, {
    method: "GET",
    headers: {
      Authorization: `Basic ${PUBLIC_WP_USER}:${PUBLIC_WP_API_KEY}`,
    },
  });
}

export function simpleFetch(path: string) {
  return baseFetch(WP_REST_API + path);
}
