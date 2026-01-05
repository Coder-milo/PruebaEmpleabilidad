
const BASE_URL = "https://rickandmortyapi.com/api"

export const fetchCharacters = async (page: number) => {
  const res = await fetch(`${BASE_URL}/character?page=${page}`)

  if (!res.ok) {
    throw new Error("Failed to fetch characters")
  }

  return res.json()
}
