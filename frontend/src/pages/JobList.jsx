import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getJobs } from '../api'

export default function JobList() {
    const [jobs, setJobs] = useState([])

    useEffect(() => {
        getJobs().then(setJobs)
    }, [])

    return (
        <div className="card shadow-sm">
            <div className="card-body">
                <h2 className="mb-3">Jobs</h2>

                {jobs.length === 0 ? (
                    <p>No jobs found.</p>
                ) : (
                    <table className="table table-striped">
                        <thead>
                        <tr>
                            <th>Title</th>
                            <th>Customer</th>
                            <th>Status</th>
                            <th>Producer</th>
                        </tr>
                        </thead>
                        <tbody>
                        {jobs.map((job) => (
                            <tr key={job.id}>
                                <td>{job.title}</td>
                                <td>{job.customerName}</td>
                                <td>{job.status}</td>
                                <td>{job.producer?.name}</td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    )
}