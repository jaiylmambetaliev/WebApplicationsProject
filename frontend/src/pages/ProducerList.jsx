import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getProducers } from '../api'

export default function ProducerList() {
    const [producers, setProducers] = useState([])

    useEffect(() => {
        getProducers().then(setProducers)
    }, [])

    return (
        <div className="card shadow-sm">
            <div className="card-body">
                <div className="d-flex justify-content-between align-items-center mb-3">
                    <h2>Producers</h2>
                    <Link className="btn btn-primary" to="/producers/new">
                        Add Producer
                    </Link>
                </div>

                {producers.length === 0 ? (
                    <p>No producers found.</p>
                ) : (
                    <table className="table table-striped">
                        <thead>
                        <tr>
                            <th>Name</th>
                            <th>Service Type</th>
                            <th>Status</th>
                            <th></th>
                        </tr>
                        </thead>
                        <tbody>
                        {producers.map((producer) => (
                            <tr key={producer.id}>
                                <td>{producer.name}</td>
                                <td>{producer.serviceType}</td>
                                <td>{producer.status}</td>
                                <td>
                                    <Link
                                        className="btn btn-sm btn-outline-primary"
                                        to={`/producers/${producer.id}`}
                                    >
                                        Details
                                    </Link>
                                </td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    )
}