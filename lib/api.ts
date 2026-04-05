const API_URL = 'http://127.0.0.1:8000'

export async function getRolesFromAPI() {
  const res = await fetch(`${API_URL}/roles/`)
  const data = await res.json()
  return (data.roles || []).map((role: any) => ({
    id: role.id,
    title: role.title,
    genre: role.genre,
    description: role.description,
    deadline: role.deadline,
    createdBy: role.created_by_name || 'CastIQ Studio',
    createdAt: role.created_at,
    createdByEmail: role.created_by_email || '',
  }))
}

export async function getDirectorRolesFromAPI(directorEmail: string) {
  const res = await fetch(
    `${API_URL}/roles/?director_email=${encodeURIComponent(directorEmail)}`
  )
  const data = await res.json()
  return (data.roles || []).map((role: any) => ({
    id: role.id,
    title: role.title,
    genre: role.genre,
    description: role.description,
    deadline: role.deadline,
    createdBy: role.created_by_name || 'CastIQ Studio',
    createdAt: role.created_at,
    createdByEmail: role.created_by_email || '',
  }))
}

export async function createRoleAPI(data: {
  title: string
  genre: string
  description: string
  deadline: string
  created_by_email: string
  created_by_name: string
}) {
  const res = await fetch(`${API_URL}/roles/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
  return res.json()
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
  return data.submissions || []
}

export async function getDirectorSubmissionsFromAPI(directorEmail: string) {
  const res = await fetch(
    `${API_URL}/submissions/?director_email=${encodeURIComponent(directorEmail)}`
  )
  const data = await res.json()
  return data.submissions || []
}

export async function updateSubmissionStatusAPI(
  id: string,
  status: string,
  actorEmail?: string,
  actorName?: string,
  roleTitle?: string
) {
  const res = await fetch(`${API_URL}/submissions/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      status,
      actor_email: actorEmail,
      actor_name: actorName,
      role_title: roleTitle
    })
  })
  return res.json()
}

export async function analyzeTapeAPI(
  videoFile: File,
  actorId: string,
  actorEmail: string,
  roleId: string
) {
  const formData = new FormData()
  formData.append('video', videoFile)
  formData.append('actor_id', actorId)
  formData.append('actor_email', actorEmail)
  formData.append('role_id', roleId)
  const res = await fetch(`${API_URL}/analyze/tape`, {
    method: 'POST',
    body: formData
  })
  return res.json()
}