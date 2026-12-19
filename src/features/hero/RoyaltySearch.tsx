import { useState } from 'react'
import type { FormEvent } from 'react'
import { site } from '@/config/site'
export function RoyaltySearch() {
  const [artist, setArtist] = useState('')
  const [submitted, setSubmitted] = useState(false)
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (artist.trim()) setSubmitted(true)
  }
  return (
    <div className="search-area">
      <form onSubmit={submit} className="royalty-search">
        <label htmlFor="artist" className="sr-only">
          Artist name or Spotify link
        </label>
        <svg
          className="search-icon"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <circle
            cx="10.5"
            cy="10.5"
            r="6.5"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path d="m16 16 5 5" stroke="currentColor" strokeWidth="1.5" />
        </svg>
        <input
          id="artist"
          required
          maxLength={200}
          value={artist}
          onChange={(event) => {
            setArtist(event.target.value)
            setSubmitted(false)
          }}
          placeholder="Artist name or Spotify link"
          autoComplete="off"
        />
        <button type="submit">
          Find my royalties <span aria-hidden="true">↗</span>
        </button>
      </form>
      {submitted && (
        <div className="search-result" role="status">
          <strong>Ready to find your royalties, {artist.trim()}?</strong>
          <p>
            This concept doesn’t run a live search. Continue to Monetunes’
            official calculator to get an estimate.
          </p>
          <a href={site.links.calculator}>Open royalty calculator ↗</a>
        </div>
      )}
    </div>
  )
}
