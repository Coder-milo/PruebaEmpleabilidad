'use client'
import { useEffect, useState } from "react"
import { Card } from "./components/Card"
import FiltersPanel from "../components/FiltersPanel"
import { fetchCharacters } from "../services/api"
import { Character } from "../types/character"

export default function Home() {
  // state to store the list of characters fetched from the api
  const [characters, setCharacters] = useState<Character[]>([])
  // state to control loading indicator
  const [loading, setLoading] = useState(false)
  // state to store possible error messages
  const [error, setError] = useState<string | null>(null)
  // state to control current page for pagination
  const [page, setPage] = useState(1)
  // state for search input value
  const [search, setSearch] = useState("")
  // I add stated for status filter selection
  const [status, setStatus] = useState("all")
  // effect that runs when page changes to fetch characters
  useEffect(() => {
    // async function to load characters from the api
    const loadCharacters = async () => {
      try {
        // enable loading state before request
        setLoading(true)
        setError(null)

        // fetch characters for the current page
        const data = await fetchCharacters(page)

        // if page is 1 replace characters otherwise append new ones
        setCharacters(prev =>
          page===1?data.results:[...prev,...data.results]
        )
      } catch (err) {
        console.error(err)
        setError("something went wrong while loading characters.")
      } finally {
        // disable loading state after request finishes
        setLoading(false)
      }
    }
    // call the async function
    loadCharacters()
  }, [page])
  // filter characters based on search text and status
  const filteredCharacters = characters.filter(char => {
    // check if character name matches search input
    const matchSearch = char.name
      .toLowerCase()
      .includes(search.toLowerCase())
    // check if character status matches selected filter
    const matchStatus =
      status === "all" || char.status === status
    // return true only if both conditions are met
    return matchSearch && matchStatus
  })
  return (
    <div>
      {/* filters panel for search and status selection */}
      <FiltersPanel
        search={search}
        status={status}
        onSearchChange={setSearch}
        onStatusChange={setStatus}
      />

      {/* display error message if an error exists */}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {/* show empty state when no results are found */}
      {!loading && filteredCharacters.length === 0 && !error && (
        <p>no characters found.</p>
      )}

      {/* render character cards */}
      {filteredCharacters.map(char => (
        <div key={char.id}>
          <h3>{char.name}</h3>
          <Card
            title={char.name}
            description={`${char.species} - ${char.status}`}
            imageUrl={char.image}
          />
        </div>
      ))}

      {/* button to load next page of characters */}
      <button onClick={() => setPage(p => p + 1)} disabled={loading}>
        {loading ? "loading..." : "load more"}
      </button>
    </div>
  )
}
