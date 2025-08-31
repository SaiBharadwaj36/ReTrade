import React, { useState } from 'react'
import { Button, Form, Alert, Card } from 'react-bootstrap'
import { useDispatch, useSelector } from 'react-redux'
import { generateProductDescription } from '../actions/productActions'

const GeminiTest = () => {
  const [testData, setTestData] = useState({
    name: 'iPhone 12 Pro',
    category: 'Electronics',
    price: 500,
    negotiable: true,
    address: 'New York, NY',
    images: []
  })

  const dispatch = useDispatch()
  const productDescriptionGeneration = useSelector((state) => state.productDescriptionGeneration)
  const { loading, error, description, usedImages } = productDescriptionGeneration

  const handleTestGeneration = async () => {
    try {
      await dispatch(generateProductDescription(testData))
    } catch (error) {
      console.error('Test generation failed:', error)
    }
  }

  const handleInputChange = (field, value) => {
    setTestData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  return (
    <Card className='p-4'>
      <Card.Title>🧪 Gemini AI Integration Test</Card.Title>
      
      <Form>
        <Form.Group className='mb-3'>
          <Form.Label>Product Name</Form.Label>
          <Form.Control
            type='text'
            value={testData.name}
            onChange={(e) => handleInputChange('name', e.target.value)}
          />
        </Form.Group>

        <Form.Group className='mb-3'>
          <Form.Label>Category</Form.Label>
          <Form.Control
            type='text'
            value={testData.category}
            onChange={(e) => handleInputChange('category', e.target.value)}
          />
        </Form.Group>

        <Form.Group className='mb-3'>
          <Form.Label>Price</Form.Label>
          <Form.Control
            type='number'
            value={testData.price}
            onChange={(e) => handleInputChange('price', parseFloat(e.target.value))}
          />
        </Form.Group>

        <Form.Group className='mb-3'>
          <Form.Label>Address</Form.Label>
          <Form.Control
            type='text'
            value={testData.address}
            onChange={(e) => handleInputChange('address', e.target.value)}
          />
        </Form.Group>

        <Form.Group className='mb-3'>
          <Form.Check
            type='checkbox'
            label='Price Negotiable'
            checked={testData.negotiable}
            onChange={(e) => handleInputChange('negotiable', e.target.checked)}
          />
        </Form.Group>

        <Button
          variant='primary'
          onClick={handleTestGeneration}
          disabled={loading}
          className='mb-3'
        >
          {loading ? 'Generating...' : 'Test AI Description Generation'}
        </Button>
      </Form>

      {error && (
        <Alert variant='danger'>
          <strong>Error:</strong> {error}
        </Alert>
      )}

      {description && (
        <Alert variant='success'>
          <strong>Generated Description:</strong>
          <p className='mt-2'>{description}</p>
          <small>Used images: {usedImages ? 'Yes' : 'No'}</small>
        </Alert>
      )}
    </Card>
  )
}

export default GeminiTest 