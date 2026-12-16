const FALLBACK_POSTER =
  "data:image/svg+xml;charset=UTF-8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="560" viewBox="0 0 400 560">
      <rect width="400" height="560" fill="#171720"/>
      <rect x="20" y="20" width="360" height="520" rx="12" fill="none" stroke="#2c2c38" stroke-width="2"/>
      <text x="200" y="275" text-anchor="middle" fill="#888896" font-family="sans-serif" font-size="22" font-weight="600">No Poster Available</text>
    </svg>`
  );

const FALLBACK_AVATAR =
  "data:image/svg+xml;charset=UTF-8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="240" viewBox="0 0 200 240">
      <rect width="200" height="240" fill="#1b1b26"/>
      <circle cx="100" cy="88" r="36" fill="#323244"/>
      <path d="M40 210c0-36 27-58 60-58s60 22 60 58" fill="#323244"/>
    </svg>`
  );

/**
 * Return a safe poster URL for a TVMaze show, falling back to a local placeholder.
 */
export function getShowPoster(show, preferOriginal = false) {
  if (preferOriginal) {
    return show?.image?.original || show?.image?.medium || FALLBACK_POSTER;
  }
  return show?.image?.medium || show?.image?.original || FALLBACK_POSTER;
}

/**
 * Return a safe cast member image URL with a local avatar fallback.
 */
export function getCastImage(member) {
  return (
    member?.person?.image?.medium ||
    member?.character?.image?.medium ||
    FALLBACK_AVATAR
  );
}

/**
 * Return the average rating or "N/A" when TVMaze returns null.
 */
export function getShowRating(show) {
  return show?.rating?.average != null ? show.rating.average : "N/A";
}

/**
 * Return the show's genres array with a fallback when empty or missing.
 */
export function getShowGenres(show) {
  return Array.isArray(show?.genres) && show.genres.length > 0
    ? show.genres
    : ["Uncategorized"];
}

/**
 * Extract the premiere year from YYYY-MM-DD or return "N/A".
 */
export function getShowYear(show) {
  return show?.premiered ? show.premiered.slice(0, 4) : "N/A";
}

/**
 * Strip HTML tags from a TVMaze summary string.
 */
export function stripHtml(html) {
  if (!html) return "";
  return html.replace(/<[^>]+>/g, "").trim();
}
