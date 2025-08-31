import mongoose from 'mongoose'


const connectDB = async () => {
  try {
    // Check if MONGO_URI is defined
    if (!process.env.MONGO_URI) {
      console.error('MONGO_URI is not defined in environment variables')
      process.exit(1)
    }

    console.log('Attempting to connect to MongoDB...')
    console.log('MongoDB URI:', process.env.MONGO_URI.replace(/\/\/[^:]+:[^@]+@/, '//***:***@')) // Hide credentials in logs

    const conn = await mongoose.connect(process.env.MONGO_URI, {
      // Removed deprecated options for newer Mongoose versions
      // useUnifiedTopology: true,  // No longer needed
      // useNewUrlParser: true,      // No longer needed  
      // useCreateIndex: true,       // No longer needed
    })
    
    console.log(`✅ MongoDB connected successfully: ${conn.connection.host}`)
    console.log(`📊 Database: ${conn.connection.name}`)
    
  } catch (err) {
    console.error('❌ MongoDB connection error:')
    console.error('Error details:', err.message)
    
    if (err.name === 'MongoParseError') {
      console.error('This appears to be a connection string parsing error.')
      console.error('Please check your MONGO_URI format.')
    }
    
    process.exit(1)
  }
}

export default connectDB
