
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { saveReport } from '../../utils/reports'
import '../../App.css'

function ReportProblem() {
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    title: '',
    category: '',
    description: '',
    location: '',
  })

  const [photo, setPhoto] = useState(null)
  const [message, setMessage] = useState('')

  function handleChange(event) {
    const { name, value } = event.target

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }))
  }

  async function handleSubmit(event) {
    event.preventDefault()

    const newReport = {
      id: `SS-${Date.now()}`,
      title: formData.title.trim(),
      category: formData.category,
      description: formData.description.trim(),
      location: formData.location.trim(),
      date: new Date().toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
      status: 'Reported',
    }

    try {
      await saveReport(newReport)
      setMessage('Report submitted successfully!')

      setFormData({
        title: '',
        category: '',
        description: '',
        location: '',
      })

      setPhoto(null)

      event.target.reset()

      navigate('/my-reports')
    } catch (error) {
      console.error('Unable to save report:', error)
      setMessage('Unable to save your report. Please try again.')
    }
  }

  return (
    <div className="report-page">
      <section className="report-header">
        <span className="section-label">CITIZEN PORTAL</span>
        <h1>Report a Problem</h1>
        <p>
          Tell us about a local problem so the right people
          can work towards a solution.
        </p>
      </section>

      <form className="report-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="title">Problem Title *</label>
          <input
            id="title"
            name="title"
            type="text"
            placeholder="e.g. Damaged road near school"
            value={formData.title}
            onChange={handleChange}
            required
            maxLength={120}
          />
        </div>

        <div className="form-group">
          <label htmlFor="category">Problem Category *</label>
          <select
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
          >
            <option value="">Select a category</option>
            <option value="Roads">Roads and Infrastructure</option>
            <option value="Water">Water Supply</option>
            <option value="Electricity">Electricity</option>
            <option value="Sanitation">Sanitation and Waste</option>
            <option value="Environment">Environment</option>
            <option value="Public Safety">Public Safety</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="description">Problem Description *</label>
          <textarea
            id="description"
            name="description"
            placeholder="Describe the problem, its impact and any useful details..."
            value={formData.description}
            onChange={handleChange}
            rows={5}
            required
            maxLength={2000}
          />
        </div>

        <div className="form-group">
          <label htmlFor="location">Problem Location *</label>
          <input
            id="location"
            name="location"
            type="text"
            placeholder="Enter area, city or nearby landmark"
            value={formData.location}
            onChange={handleChange}
            required
            maxLength={200}
          />
        </div>

        <div className="form-group">
          <label htmlFor="photo">Upload a Photo (optional)</label>
          <input
            id="photo"
            name="photo"
            type="file"
            accept="image/*"
            onChange={(event) => {
              setPhoto(event.target.files?.[0] ?? null)
            }}
          />
          <small>Photo storage is not enabled in this version; only the report details will be submitted.</small>
        </div>

        <button type="submit" className="btn btn-primary submit-btn">
          Submit Problem
        </button>

        {message && (
          <p className="form-message" role="status">
            {message}
          </p>
        )}
      </form>
    </div>
  )
}

export default ReportProblem
