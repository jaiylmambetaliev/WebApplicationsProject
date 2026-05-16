const API_URL = 'http://localhost:8080/api'

export async function getProducers() {
    const response = await fetch(`${API_URL}/producers`)
    return response.json()
}

export async function getProducer(id) {
    const response = await fetch(`${API_URL}/producers/${id}`)
    return response.json()
}

export async function createProducer(producer) {
    const response = await fetch(`${API_URL}/producers`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(producer),
    })

    return response.json()
}

export async function updateProducer(id, producer) {
    const response = await fetch(`${API_URL}/producers/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(producer),
    })

    return response.json()
}

export async function getAvailableProducers() {
    const response = await fetch(`${API_URL}/producers/available`)
    return response.json()
}

export async function getJobs() {
    const response = await fetch(`${API_URL}/jobs`)
    return response.json()
}
export async function createJob(job) {
    const response = await fetch(`${API_URL}/jobs`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(job),
    })

    return response.json()
}
export async function updateProducerStatus(id, status) {
    const response = await fetch(`${API_URL}/producers/${id}/status`, {
        method: 'PATCH',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status }),
    })

    return response.json()
}