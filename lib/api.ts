const API_URL = 'http://127.0.0.1:8000'

export async function getRolesFromAPI() {
  const res = await fetch(`${API_URL}/roles/`)
  const data = await res.json()
  
  // Map backend field names to frontend field names
  return data.roles.map((role: any) => ({
    id: role.id,
    title: role.title,
    genre: role.genre,
    description: role.description,
    deadline: role.deadline,
    createdBy: 'CastIQ Studio',
    createdAt: role.created_at,
  }))
}

export async function createActorAPI(data: {
  name: string
  email: string
  union_status: string
  skills: string
}) {
  const res = await fetch(`${API_URL}/actors/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  })
  return res.json()
}

export async function getSubmissionsFromAPI() {
  const res = await fetch(`${API_URL}/submissions/`)
  const data = await res.json()
  return data.submissions
}

export async function updateSubmissionStatusAPI(id: string, status: string) {
  const res = await fetch(`${API_URL}/submissions/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status })
  })
  return res.json()
}

export async function analyzeTapeAPI(videoFile: File, actorId: string) {
  const formData = new FormData()
  formData.append('video', videoFile)
  formData.append('actor_id', actorId)
  const res = await fetch(`${API_URL}/analyze/tape`, {
    method: 'POST',
    body: formData
  })
  return res.json()
}