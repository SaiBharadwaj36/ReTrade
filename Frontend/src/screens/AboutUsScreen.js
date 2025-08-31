import React from 'react'
import { Row, Col, Button } from 'react-bootstrap'
import '../App.css' // Ensure this path is correct

const AboutUsScreen = () => {
  return (
    <div className='aboutbody'>
      {/* First Row - Who are We? */}
      <Row className="justify-content-center">
        <Col md={6} className='aboutpage'>
          <h1>Who are We?</h1>
          <p>
            Actually We are not any professionals. This website has been created
            for the purpose of aiding students for buying and selling the notes
            and other items that they no longer need which might be useful for
            other new students. We take no charge for this. What we do is just
            aid in establishing the communication between buyer and seller.These
            can include: notes, drawing instruments, utensils & furnitures
            specially by students who are on the verge of leaving campus sooner
            or later.
          </p>
        </Col>
      </Row>

      {/* Second Row - Developer Contact */}
      <Row className="justify-content-center">
        <Col md={6} className='aboutpage1'>
          <h1>Developer</h1>
          <p>
            Designed and developed by{' '}
            <strong>Sai Bharadwaj</strong>{' '}
          </p>
          <h3>Contact Details</h3>
          <p>
            <i className='fas fa-phone'></i> 871*****09
            <br />
            <i className='fas fa-envelope-square'></i>{' '}
            <a target='_blank' href={`mailto:saibharadwaj879@gmail.com`} rel="noopener noreferrer">
              saibharadwaj879@gmail.com
            </a>
          </p>
        </Col>
      </Row>
    </div>
  )
}

export default AboutUsScreen