import React from 'react'
import data from '../data.json'

const Contact = () => {
    return (
        <section className="bg-gray-100 py-10 px-6 text-center rounded-lg shadow">
            <h2 className="text-2xl font-bold mb-4 text-blue-600">Contact Us</h2>
            <div className="text-gray-700 text-lg space-y-2">
                <p><span className="font-semibold">Phone:</span> {data.phone}</p>
                <p><span className="font-semibold">Address:</span> {data.address}</p>
            </div>
        </section>
    )
}

export default Contact