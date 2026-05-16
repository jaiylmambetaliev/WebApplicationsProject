import { useEffect, useState } from 'react'
import { createJob, getAvailableProducers } from '../api'

export default function CustomerPage() {
    const [producers, setProducers] = useState([])
    const [message, setMessage] = useState('')

    const [form, setForm] = useState({
        title: '',
        description: '',
        customerName: '',
        producerId: '',
    })

    useEffect(() => {
        getAvailableProducers().then(setProducers)
    }, [])

    function handleChange(event) {
        const { name, value } = event.target

        setForm({
            ...form,
            [name]: value,
        })
    }

    async function handleSubmit(event) {
        event.preventDefault()

        await createJob({
            ...form,
            producerId: Number(form.producerId),
        })

        setForm({
            title: '',
            description: '',
            customerName: '',
            producerId: '',
        })

        setMessage('Job created successfully!')
    }

    return (
        <div className="row g-4">
            <div className="col-md-6">
                <div className="card shadow-sm">
                    <div className="card-body">
                        <h2>Available Producers</h2>

                        {producers.length === 0 ? (
                            <p>No producers are currently available.</p>
                        ) : (
                            <div className="list-group">
                                {producers.map((producer) => (
                                    <div key={producer.id} className="list-group-item">
                                        <h5 className="mb-1">{producer.name}</h5>
                                        <p className="mb-1">{producer.serviceType}</p>
                                        <small>{producer.description}</small>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <div className="col-md-6">
                <div className="card shadow-sm">
                    <div className="card-body">
                        <h2>Create Job</h2>

                        {message && <div className="alert alert-success">{message}</div>}

                        <form onSubmit={handleSubmit}>
                            <div className="mb-3">
                                <label className="form-label">Customer Name</label>
                                <input
                                    className="form-control"
                                    name="customerName"
                                    value={form.customerName}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="mb-3">
                                <label className="form-label">Job Title</label>
                                <input
                                    className="form-control"
                                    name="title"
                                    value={form.title}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="mb-3">
                                <label className="form-label">Description</label>
                                <textarea
                                    className="form-control"
                                    name="description"
                                    value={form.description}
                                    onChange={handleChange}
                                    rows="3"
                                    required
                                />
                            </div>

                            <div className="mb-3">
                                <label className="form-label">Producer</label>
                                <select
                                    className="form-select"
                                    name="producerId"
                                    value={form.producerId}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">Choose producer</option>
                                    {producers.map((producer) => (
                                        <option key={producer.id} value={producer.id}>
                                            {producer.name} - {producer.serviceType}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <button
                                className="btn btn-primary"
                                type="submit"
                                disabled={producers.length === 0}
                            >
                                Create Job
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    )
}