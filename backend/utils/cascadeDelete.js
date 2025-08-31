import User from '../models/userModel.js'
import Product from '../models/productModel.js'
import Order from '../models/orderModel.js'

/**
 * Cascading delete function to remove user and all related data
 * @param {string} userId - The ID of the user to delete
 * @returns {Object} - Information about what was deleted
 */
export const cascadeDeleteUser = async (userId) => {
  try {
    const user = await User.findById(userId)
    
    if (!user) {
      throw new Error('User not found')
    }

    console.log(`Starting cascade delete for user: ${userId}`)

    // Count related data before deletion
    const productCount = await Product.countDocuments({ user: userId })
    const orderCount = await Order.countDocuments({ user: userId })

    console.log(`Found ${productCount} products and ${orderCount} orders for user ${userId}`)

    // Delete all products created by this user
    const deletedProducts = await Product.deleteMany({ user: userId })
    console.log(`Deleted ${deletedProducts.deletedCount} products`)
    
    // Delete all orders created by this user
    const deletedOrders = await Order.deleteMany({ user: userId })
    console.log(`Deleted ${deletedOrders.deletedCount} orders`)
    
    // Delete the user
    const deletedUser = await User.findByIdAndDelete(userId)
    console.log(`Deleted user: ${deletedUser._id}`)

    // Verify deletion
    const remainingProducts = await Product.countDocuments({ user: userId })
    const remainingOrders = await Order.countDocuments({ user: userId })
    const remainingUser = await User.findById(userId)

    console.log(`Verification - Remaining products: ${remainingProducts}, orders: ${remainingOrders}, user: ${remainingUser ? 'exists' : 'deleted'}`)

    return {
      success: true,
      deletedUser: deletedUser._id,
      deletedProducts: deletedProducts.deletedCount,
      deletedOrders: deletedOrders.deletedCount,
      message: `Successfully deleted user and ${deletedProducts.deletedCount} products and ${deletedOrders.deletedCount} orders`
    }
  } catch (error) {
    console.error('Cascade delete error:', error)
    throw new Error(`Cascade delete failed: ${error.message}`)
  }
}

/**
 * Get user statistics before deletion
 * @param {string} userId - The ID of the user
 * @returns {Object} - Statistics about user's data
 */
export const getUserStats = async (userId) => {
  try {
    const user = await User.findById(userId)
    
    if (!user) {
      throw new Error('User not found')
    }

    const productCount = await Product.countDocuments({ user: userId })
    const orderCount = await Order.countDocuments({ user: userId })

    return {
      user: {
        _id: user._id,
        name: user.name,
        email: user.email
      },
      statistics: {
        products: productCount,
        orders: orderCount
      }
    }
  } catch (error) {
    throw new Error(`Failed to get user stats: ${error.message}`)
  }
} 