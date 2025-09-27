import React, { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'
import DatePicker from 'react-datepicker'
import 'react-datepicker/dist/react-datepicker.css'

const EventForm = () => {
  const [formData, setFormData] = useState({
    title: '',
    startTime: new Date(),
    endTime: new Date(Date.now() + 60 * 60 * 1000), // 1 hour later
    location: '',
    description: '',
    link: '',
    categoryId: '',
    imageFile: null
  })

  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState({ type: '', text: '' })
  const [imagePreview, setImagePreview] = useState(null)

  // Utility functions
  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  const validateFile = (file) => {
    // Validate file type
    if (!file.type.startsWith('image/')) {
      throw new Error('Please select a valid image file.')
    }

    // Validate file size (10MB limit)
    const maxSize = 10 * 1024 * 1024 // 10MB
    if (file.size > maxSize) {
      throw new Error('File size must be less than 10MB.')
    }

    return true
  }

  // Fetch categories from database
  useEffect(() => {
    fetchCategories()
  }, [])

  const fetchCategories = async () => {
    try {
      const { data, error } = await supabase
        .from('categories')
        .select('*')
        .order('name')

      if (error) throw error
      setCategories(data || [])
    } catch (error) {
      console.error('Error fetching categories:', error)
      setMessage({ type: 'error', text: 'Failed to load categories' })
    }
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleDateChange = (date, field) => {
    setFormData(prev => ({
      ...prev,
      [field]: date
    }))
  }

  const handleImageChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      try {
        validateFile(file)
        setFormData(prev => ({
          ...prev,
          imageFile: file
        }))
        
        // Create preview
        const reader = new FileReader()
        reader.onload = (e) => {
          setImagePreview(e.target.result)
        }
        reader.readAsDataURL(file)
      } catch (error) {
        setMessage({ type: 'error', text: error.message })
      }
    }
  }

  const handleDragOver = (e) => {
    e.preventDefault()
    e.currentTarget.classList.add('dragover')
  }

  const handleDragLeave = (e) => {
    e.preventDefault()
    e.currentTarget.classList.remove('dragover')
  }

  const handleDrop = (e) => {
    e.preventDefault()
    e.currentTarget.classList.remove('dragover')
    
    const files = e.dataTransfer.files
    if (files.length > 0) {
      const file = files[0]
      try {
        validateFile(file)
        setFormData(prev => ({
          ...prev,
          imageFile: file
        }))
        
        // Create preview
        const reader = new FileReader()
        reader.onload = (e) => {
          setImagePreview(e.target.result)
        }
        reader.readAsDataURL(file)
      } catch (error) {
        setMessage({ type: 'error', text: error.message })
      }
    }
  }

  const uploadImage = async (file) => {
    try {
      // Generate unique filename
      const fileExt = file.name.split('.').pop()
      const timestamp = Date.now()
      const randomString = Math.random().toString(36).substring(2, 15)
      const fileName = `${timestamp}_${randomString}.${fileExt}`
      const filePath = `event-images/${fileName}`

      // Upload file to Supabase Storage
      const { data, error } = await supabase.storage
        .from('event-images')
        .upload(filePath, file, {
          cacheControl: '3600',
          upsert: false
        })

      if (error) throw error

      // Generate signed URL with 1 year expiry
      const expiresIn = 365 * 24 * 60 * 60 // 1 year in seconds
      const { data: signedUrlData, error: signedUrlError } = await supabase.storage
        .from('event-images')
        .createSignedUrl(filePath, expiresIn)

      if (signedUrlError) {
        throw signedUrlError
      }

      // Return the signed URL for better reliability
      return signedUrlData.signedUrl
    } catch (error) {
      console.error('Error uploading image:', error)
      throw new Error(`Upload failed: ${error.message}`)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setMessage({ type: '', text: '' })

    try {
      let imageUrl = null

      // Upload image if provided
      if (formData.imageFile) {
        imageUrl = await uploadImage(formData.imageFile)
      }

      // Create event description first
      let descriptionId = null
      if (formData.description || formData.link || imageUrl) {
        const { data: descriptionData, error: descError } = await supabase
          .from('event_descriptions')
          .insert({
            text: formData.description || null,
            link: formData.link || null,
            image_url: imageUrl
          })
          .select()
          .single()

        if (descError) throw descError
        descriptionId = descriptionData.id
      }

      // Create event
      const { data, error } = await supabase
        .from('events')
        .insert({
          title: formData.title,
          start_time: formData.startTime.toISOString(),
          end_time: formData.endTime.toISOString(),
          location: formData.location || null,
          category_id: formData.categoryId || null,
          description_id: descriptionId
        })
        .select()

      if (error) throw error

      setMessage({ type: 'success', text: 'Event created successfully!' })
      
      // Reset form
      setFormData({
        title: '',
        startTime: new Date(),
        endTime: new Date(Date.now() + 60 * 60 * 1000),
        location: '',
        description: '',
        link: '',
        categoryId: '',
        imageFile: null
      })
      setImagePreview(null)
      
      // Reset file input
      const fileInput = document.getElementById('image-upload')
      if (fileInput) fileInput.value = ''

    } catch (error) {
      console.error('Error creating event:', error)
      setMessage({ 
        type: 'error', 
        text: error.message || 'Failed to create event' 
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="form-container">
      <h2 style={{ marginBottom: '20px', color: '#1f2937' }}>Add New Gaming Event</h2>
      
      {message.text && (
        <div className={`${message.type}-message`}>
          {message.text}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="title">Event Title *</label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleInputChange}
            required
            placeholder="Enter event title"
          />
        </div>

        <div className="datetime-group">
          <div className="form-group">
            <label htmlFor="startTime">Start Time *</label>
            <DatePicker
              selected={formData.startTime}
              onChange={(date) => handleDateChange(date, 'startTime')}
              showTimeSelect
              timeFormat="HH:mm"
              timeIntervals={15}
              dateFormat="MMMM d, yyyy h:mm aa"
              className="form-control"
            />
          </div>

          <div className="form-group">
            <label htmlFor="endTime">End Time *</label>
            <DatePicker
              selected={formData.endTime}
              onChange={(date) => handleDateChange(date, 'endTime')}
              showTimeSelect
              timeFormat="HH:mm"
              timeIntervals={15}
              dateFormat="MMMM d, yyyy h:mm aa"
              className="form-control"
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="location">Location</label>
          <input
            type="text"
            id="location"
            name="location"
            value={formData.location}
            onChange={handleInputChange}
            placeholder="Enter event location"
          />
        </div>

        <div className="form-group">
          <label htmlFor="categoryId">Category</label>
          <select
            id="categoryId"
            name="categoryId"
            value={formData.categoryId}
            onChange={handleInputChange}
          >
            <option value="">Select a category</option>
            {categories.map(category => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleInputChange}
            placeholder="Enter event description"
          />
        </div>

        <div className="form-group">
          <label htmlFor="link">Link</label>
          <input
            type="url"
            id="link"
            name="link"
            value={formData.link}
            onChange={handleInputChange}
            placeholder="https://example.com"
          />
        </div>

        <div className="form-group">
          <label>Event Image</label>
          <div
            className="image-upload"
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={() => document.getElementById('image-upload').click()}
          >
            <input
              type="file"
              id="image-upload"
              accept="image/*"
              onChange={handleImageChange}
              style={{ display: 'none' }}
            />
            {imagePreview ? (
              <div>
                <img src={imagePreview} alt="Preview" className="image-preview" />
                <div style={{ marginTop: '10px' }}>
                  <p style={{ fontWeight: '600', marginBottom: '4px' }}>
                    {formData.imageFile?.name}
                  </p>
                  <p style={{ fontSize: '14px', color: '#6b7280' }}>
                    {formData.imageFile ? formatFileSize(formData.imageFile.size) : ''}
                  </p>
                  <p style={{ fontSize: '12px', color: '#9ca3af', marginTop: '4px' }}>
                    Click to change image
                  </p>
                </div>
              </div>
            ) : (
              <div>
                <p>📷 Click to upload or drag and drop an image</p>
                <p style={{ fontSize: '14px', color: '#6b7280' }}>
                  PNG, JPG, GIF up to 10MB
                </p>
              </div>
            )}
          </div>
        </div>

        <button
          type="submit"
          className="submit-btn"
          disabled={loading || !formData.title}
        >
          {loading ? 'Creating Event...' : 'Create Event'}
        </button>
      </form>
    </div>
  )
}

export default EventForm
