import { Link } from 'react-router-dom'
import { Calendar, MapPin, Tag } from 'lucide-react'
import { getImageUrl } from '../utils/imageUrl'

const ItemCard = ({ item }) => {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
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

  const getTypeColor = (type) => {
    return type === 'lost' ? 'bg-red-100 text-red-800' : 'bg-blue-100 text-blue-800'
  }

  return (
    <Link to={`/item/${item._id}`} className="card block">
      <div className="relative h-48 bg-gray-200 overflow-hidden">
        {item.image ? (
          <img
            src={getImageUrl(item.image)}
            alt={item.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400">
            No Image
          </div>
        )}
        <div className="absolute top-2 right-2">
          <span className={`px-2 py-1 rounded text-xs font-medium ${getTypeColor(item.type)}`}>
            {item.type.toUpperCase()}
          </span>
        </div>
        <div className="absolute top-2 left-2">
          <span className={`px-2 py-1 rounded text-xs font-medium ${getStatusColor(item.status)}`}>
            {item.status.toUpperCase()}
          </span>
        </div>
      </div>
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800 mb-2 line-clamp-1">{item.title}</h3>
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">{item.description}</p>
        <div className="flex flex-wrap gap-2 text-xs text-gray-500">
          <div className="flex items-center space-x-1">
            <Tag className="w-3 h-3" />
            <span>{item.category}</span>
          </div>
          <div className="flex items-center space-x-1">
            <MapPin className="w-3 h-3" />
            <span>{item.location}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Calendar className="w-3 h-3" />
            <span>{formatDate(item.date)}</span>
          </div>
        </div>
      </div>
    </Link>
  )
}

export default ItemCard
