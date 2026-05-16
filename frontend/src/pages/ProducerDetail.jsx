import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getProducer, updateProducerStatus } from '../api'

export default function ProducerDetail() {
    const { id } = useParams()
    const [producer, setProducer] = useState(null)

    useEffect(() => {
        getProducer(id).then(setProducer)
    }, [id])

    if (!producer) {
        return <p>Loading...</p>
    }
    async function handleStatusChange(status) {
        const updatedProducer = await updateProducerStatus(producer.id, status)
        setProducer(updatedProducer)
    }
    return (
        <div className="card shadow-sm">
            <div className="card-body">
                <h2>{producer.name}</h2>

                <p>
                    <strong>Service Type:</strong> {producer.serviceType}
                </p>

                <p>
                    <strong>Status:</strong> {producer.status}
                </p>

                <div className="mb-3">
                    <p className="mb-2">
                        <strong>Update Status:</strong>
                    </p>

                    <div className="d-flex gap-2 flex-wrap">
                        <button
                            className="btn btn-success btn-sm"
                            onClick={() => handleStatusChange('AVAILABLE')}
                        >
                            Available
                        </button>

                        <button
                            className="btn btn-warning btn-sm"
                            onClick={() => handleStatusChange('WORKING')}
                        >
                            Working
                        </button>

                        <button
                            className="btn btn-outline-secondary btn-sm"
                            onClick={() => handleStatusChange('NOT_AVAILABLE')}
                        >
                            Not Available
                        </button>
                    </div>
                </div>

                <p>
                    <strong>Description:</strong> {producer.description}
                </p>

                <div className="d-flex gap-2">
                    <Link className="btn btn-secondary" to="/producers">
                        Back
                    </Link>

                    <Link className="btn btn-primary" to={`/producers/${producer.id}/edit`}>
                        Edit
                    </Link>
                </div>
            </div>
        </div>
    )
}