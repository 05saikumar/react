const BASE_URL = "http://localhost:3143"

export async function getEmployees(page=1, limit=10) {
  const res = await fetch(`${BASE_URL}/employee/?page=${page}&limit=${limit}`)

  if (!res.ok) {
      console.log(res)
    throw new Error("Failed to fetch employees")
  }

  return res.json()
}
