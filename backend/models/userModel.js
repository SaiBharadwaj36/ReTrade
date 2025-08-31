import mongoose from 'mongoose'
import bcrypt from 'bcryptjs'
const userSchema = mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
    address: {
      type: String,
      required: true,
    },
    contact: {
      phone_no: {
        type: String,
        required: true,
      },
      isVerified: {
        type: Boolean,
        required: true,
        default: false,
      },
    },
    isAdmin: {
      type: Boolean,
      required: true,
      default: false,
    },
  },
  {
    timestamps: true,
  }
)

userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password)
}


//this is for encrypting the password
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) {
    next()
  }
  const salt = await bcrypt.genSalt(10)
  this.password = await bcrypt.hash(this.password, salt)
})

// Add middleware to handle cascading deletes for findOneAndDelete and findByIdAndDelete
userSchema.pre('findOneAndDelete', async function(next) {
  try {
    const Product = mongoose.model('Product')
    const Order = mongoose.model('Order')
    
    // Get the user ID from the query
    const userId = this.getQuery()._id
    
    if (userId) {
      // Delete all products created by this user
      await Product.deleteMany({ user: userId })
      
      // Delete all orders created by this user
      await Order.deleteMany({ user: userId })
    }
    
    next()
  } catch (error) {
    next(error)
  }
})

// Also handle deleteOne operations
userSchema.pre('deleteOne', async function(next) {
  try {
    const Product = mongoose.model('Product')
    const Order = mongoose.model('Order')
    
    // Get the user ID from the query
    const userId = this.getQuery()._id
    
    if (userId) {
      // Delete all products created by this user
      await Product.deleteMany({ user: userId })
      
      // Delete all orders created by this user
      await Order.deleteMany({ user: userId })
    }
    
    next()
  } catch (error) {
    next(error)
  }
})

const User = mongoose.model('User', userSchema)
export default User
