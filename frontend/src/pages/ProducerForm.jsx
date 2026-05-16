import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { createProducer, getProducer, updateProducer } from '../api'

export default function ProducerForm() {
    const { id } = useParams()
    const navigate = useNavigate()
    const isEditing = Boolean(id)

    const [form, setForm] = useState({
        name: '',
        serviceType: '',
        description: '',
        status: 'NOT_AVAILABLE',
    })

    useEffect(() => {
        if (isEditing) {
            getProducer(id).then((producer) => {
                setForm({
                    name: producer.name,
                    serviceType: producer.serviceType,
                    description: producer.description,
                    status: producer.status,
                })
            })
        }
    }, [id, isEditing])

    function handleChange(event) {
        const { name, value } = event.target

        setForm({
            ...form,
            [name]: value,
        })
    }

    async function handleSubmit(event) {
        event.preventDefault()

        if (isEditing) {
            await updateProducer(id, form)
            navigate(`/producers/${id}`)
        } else {
            const createdProducer = await createProducer(form)
            navigate(`/producers/${createdProducer.id}`)
        }
    }

    return (
        <div className="card shadow-sm">
            <div className="card-body">
                <h2>{isEditing ? 'Edit Producer' : 'Add Producer'}</h2>

                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label className="form-label">Name</label>
                        <input
                            className="form-control"
                            name="name"
                            value={form.name}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Service Type</label>
                        <input
                            className="form-control"
                            name="serviceType"
                            value={form.serviceType}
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
                        <label className="form-label">Status</label>
                        <select
                            className="form-select"
                            name="status"
                            value={form.status}
                            onChange={handleChange}
                        >
                            <option value="AVAILABLE">AVAILABLE</option>
                            <option value="NOT_AVAILABLE">NOT_AVAILABLE</option>
                            <option value="WORKING">WORKING</option>
                        </select>
                    </div>

                    <div className="d-flex gap-2">
                        <button className="btn btn-primary" type="submit">
                            Save
                        </button>

                        <button
                            className="btn btn-secondary"
                            type="button"
                            onClick={() => navigate('/producers')}
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}