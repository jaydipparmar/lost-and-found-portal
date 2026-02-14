import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import api from '../services/api'
import toast from 'react-hot-toast'
import { Calendar, MapPin, Tag, User, MessageSquare, ArrowLeft } from 'lucide-react'
import { getImageUrl } from '../utils/imageUrl'

const ItemDetails = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()
  const [item, setItem] = useState(null)
  const [loading, setLoading] = useState(true)
  const [claimMessage, setClaimMessage] = useState('')
  const [showClaimForm, setShowClaimForm] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    fetchItem()
  }, [id])

  const fetchItem = async () => {
    try {
      const response = await api.get(`/items/${id}`)
      setItem(response.data)
    } catch (error) {
      toast.error('Failed to load item')
      navigate('/')
    } finally {
      setLoading(false)
    }
  }

  const handleClaim = async (e) => {
    e.preventDefault()
    if (!user) {
      toast.error('Please login to claim items')
      navigate('/login')
      return
    }

    if (claimMessage.length < 10) {
      toast.error('Please provide a detailed message (at least 10 characters)')
      return
    }

    try {
      setSubmitting(true)
      await api.post('/claims', {
        itemId: id,
        message: claimMessage
      })
      toast.success('Claim request submitted successfully!')
      setShowClaimForm(false)
      setClaimMessage('')
      fetchItem()
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to submit claim'
      toast.error(message)
    } finally {
      setSubmitting(false)
    }
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'available':
        return 'bg-green-100 text-green-800'
      case 'claimed':
        return 'bg-yellow-100 text-yellow-800'
      case 'returned':
        return 'bg-blue-100 text-blue-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  if (!item) {
    return null
  }

  const canClaim = user && item.status === 'available' && item.postedBy._id.toString() !== (user.id || user._id?.toString())

  return (
    <div className="max-w-4xl mx-auto">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center space-x-2 text-gray-600 hover:text-primary-600 mb-4"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back</span>
      </button>

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        {/* Image */}
        <div className="h-96 bg-gray-200">
          {item.image ? (
            <img
              src={getImageUrl(item.image)}
              alt={item.title}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-400">
              No Image Available
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(item.status)}`}>
                  {item.status.toUpperCase()}
                </span>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                  item.type === 'lost' ? 'bg-red-100 text-red-800' : 'bg-blue-100 text-blue-800'
                }`}>
                  {item.type.toUpperCase()}
                </span>
              </div>
              <h1 className="text-3xl font-bold text-gray-800 mb-2">{item.title}</h1>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="flex items-center space-x-2 text-gray-600">
              <Tag className="w-5 h-5" />
              <span className="font-medium">Category:</span>
              <span>{item.category}</span>
            </div>
            <div className="flex items-center space-x-2 text-gray-600">
              <MapPin className="w-5 h-5" />
              <span className="font-medium">Location:</span>
              <span>{item.location}</span>
            </div>
            <div className="flex items-center space-x-2 text-gray-600">
              <Calendar className="w-5 h-5" />
              <span className="font-medium">Date:</span>
              <span>{formatDate(item.date)}</span>
            </div>
          </div>

          <div className="mb-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-2">Description</h2>
            <p className="text-gray-600 whitespace-pre-wrap">{item.description}</p>
          </div>

          <div className="border-t pt-6">
            <div className="flex items-center space-x-2 mb-4">
              <User className="w-5 h-5 text-gray-600" />
              <div>
                <p className="font-medium text-gray-800">Posted by</p>
                <p className="text-gray-600">{item.postedBy.name}</p>
                <p className="text-sm text-gray-500">{item.postedBy.collegeName}</p>
              </div>
            </div>

            {canClaim && (
              <div className="mt-4">
                {!showClaimForm ? (
                  <button
                    onClick={() => setShowClaimForm(true)}
                    className="btn btn-primary"
                  >
                    <MessageSquare className="w-4 h-4 mr-2 inline" />
                    Claim This Item
                  </button>
                ) : (
                  <form onSubmit={handleClaim} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Why do you think this is yours? (Provide details)
                      </label>
                      <textarea
                        value={claimMessage}
                        onChange={(e) => setClaimMessage(e.target.value)}
                        rows="4"
                        className="input"
                        placeholder="Describe why you believe this item belongs to you..."
                        required
                        minLength={10}
                      />
                    </div>
                    <div className="flex gap-2">
                      <button
                        type="submit"
                        disabled={submitting || claimMessage.length < 10}
                        className="btn btn-primary disabled:opacity-50"
                      >
                        {submitting ? 'Submitting...' : 'Submit Claim'}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setShowClaimForm(false)
                          setClaimMessage('')
                        }}
                        className="btn btn-secondary"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                )}
              </div>
            )}

            {item.status === 'claimed' && item.claimedBy && (
              <div className="mt-4 p-4 bg-yellow-50 rounded-lg">
                <p className="text-sm text-yellow-800">
                  This item has been claimed by {item.claimedBy.name}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ItemDetails
