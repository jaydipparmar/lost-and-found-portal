import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import api from '../services/api'
import toast from 'react-hot-toast'
import { Users, Package, MessageSquare, CheckCircle, XCircle, Trash2, BarChart3 } from 'lucide-react'

const AdminPanel = () => {
  const { user } = useAuth()
  const [activeTab, setActiveTab] = useState('stats')
  const [stats, setStats] = useState(null)
  const [users, setUsers] = useState([])
  const [items, setItems] = useState([])
  const [claims, setClaims] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchData()
  }, [activeTab])

  const fetchData = async () => {
    try {
      setLoading(true)
      if (activeTab === 'stats') {
        const response = await api.get('/admin/stats')
        setStats(response.data.stats)
      } else if (activeTab === 'users') {
        const response = await api.get('/admin/users')
        setUsers(response.data.users)
      } else if (activeTab === 'items') {
        const response = await api.get('/admin/items')
        setItems(response.data.items)
      } else if (activeTab === 'claims') {
        const response = await api.get('/admin/claims')
        setClaims(response.data.claims)
      }
    } catch (error) {
      toast.error('Failed to load data')
    } finally {
      setLoading(false)
    }
  }

  const handleApproveClaim = async (claimId) => {
    try {
      await api.put(`/admin/claims/${claimId}/approve`)
      toast.success('Claim approved successfully')
      fetchData()
    } catch (error) {
      toast.error('Failed to approve claim')
    }
  }

  const handleRejectClaim = async (claimId) => {
    try {
      await api.put(`/admin/claims/${claimId}/reject`)
      toast.success('Claim rejected successfully')
      fetchData()
    } catch (error) {
      toast.error('Failed to reject claim')
    }
  }

  const handleDeleteItem = async (itemId) => {
    if (!window.confirm('Are you sure you want to delete this item?')) {
      return
    }
    try {
      await api.delete(`/admin/items/${itemId}`)
      toast.success('Item deleted successfully')
      fetchData()
    } catch (error) {
      toast.error('Failed to delete item')
    }
  }

  const handleMarkReturned = async (itemId) => {
    try {
      await api.put(`/admin/items/${itemId}/returned`)
      toast.success('Item marked as returned')
      fetchData()
    } catch (error) {
      toast.error('Failed to update item')
    }
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Admin Panel</h1>
        <p className="text-gray-600">Manage the Campus Lost & Found Portal</p>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex flex-wrap gap-2 mb-6">
          <button
            onClick={() => setActiveTab('stats')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              activeTab === 'stats'
                ? 'bg-primary-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <BarChart3 className="w-4 h-4 inline mr-2" />
            Statistics
          </button>
          <button
            onClick={() => setActiveTab('users')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              activeTab === 'users'
                ? 'bg-primary-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <Users className="w-4 h-4 inline mr-2" />
            Users
          </button>
          <button
            onClick={() => setActiveTab('items')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              activeTab === 'items'
                ? 'bg-primary-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <Package className="w-4 h-4 inline mr-2" />
            Items
          </button>
          <button
            onClick={() => setActiveTab('claims')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              activeTab === 'claims'
                ? 'bg-primary-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <MessageSquare className="w-4 h-4 inline mr-2" />
            Claims
          </button>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
          </div>
        ) : (
          <>
            {activeTab === 'stats' && stats && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-blue-50 p-6 rounded-lg">
                  <p className="text-sm text-blue-600 font-medium mb-1">Total Users</p>
                  <p className="text-3xl font-bold text-blue-800">{stats.totalUsers}</p>
                </div>
                <div className="bg-green-50 p-6 rounded-lg">
                  <p className="text-sm text-green-600 font-medium mb-1">Total Items</p>
                  <p className="text-3xl font-bold text-green-800">{stats.totalItems}</p>
                </div>
                <div className="bg-yellow-50 p-6 rounded-lg">
                  <p className="text-sm text-yellow-600 font-medium mb-1">Pending Claims</p>
                  <p className="text-3xl font-bold text-yellow-800">{stats.pendingClaims}</p>
                </div>
                <div className="bg-purple-50 p-6 rounded-lg">
                  <p className="text-sm text-purple-600 font-medium mb-1">Available Items</p>
                  <p className="text-3xl font-bold text-purple-800">{stats.availableItems}</p>
                </div>
              </div>
            )}

            {activeTab === 'users' && (
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">College</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Role</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {users.map((u) => (
                      <tr key={u._id}>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{u.name}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{u.email}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{u.collegeName}</td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`px-2 py-1 text-xs rounded-full ${
                            u.role === 'admin' ? 'bg-purple-100 text-purple-800' : 'bg-gray-100 text-gray-800'
                          }`}>
                            {u.role}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {activeTab === 'items' && (
              <div className="space-y-4">
                {items.map((item) => (
                  <div key={item._id} className="border rounded-lg p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-800">{item.title}</h3>
                        <p className="text-sm text-gray-600 mt-1">{item.description}</p>
                        <div className="flex gap-2 mt-2">
                          <span className="text-xs px-2 py-1 bg-gray-100 rounded">{item.type}</span>
                          <span className="text-xs px-2 py-1 bg-gray-100 rounded">{item.category}</span>
                          <span className="text-xs px-2 py-1 bg-gray-100 rounded">{item.status}</span>
                        </div>
                        <p className="text-xs text-gray-500 mt-2">Posted by: {item.postedBy.name}</p>
                      </div>
                      <div className="flex gap-2">
                        {item.status === 'claimed' && (
                          <button
                            onClick={() => handleMarkReturned(item._id)}
                            className="px-3 py-1 bg-blue-600 text-white rounded text-sm hover:bg-blue-700"
                          >
                            Mark Returned
                          </button>
                        )}
                        <button
                          onClick={() => handleDeleteItem(item._id)}
                          className="px-3 py-1 bg-red-600 text-white rounded text-sm hover:bg-red-700"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'claims' && (
              <div className="space-y-4">
                {claims.map((claim) => (
                  <div key={claim._id} className="border rounded-lg p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-800">{claim.item.title}</h3>
                        <p className="text-sm text-gray-600 mt-1">{claim.message}</p>
                        <p className="text-xs text-gray-500 mt-2">
                          Claimed by: {claim.claimant.name} ({claim.claimant.email})
                        </p>
                        <span className={`inline-block mt-2 px-2 py-1 text-xs rounded ${
                          claim.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                          claim.status === 'approved' ? 'bg-green-100 text-green-800' :
                          'bg-red-100 text-red-800'
                        }`}>
                          {claim.status}
                        </span>
                      </div>
                      {claim.status === 'pending' && (
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleApproveClaim(claim._id)}
                            className="px-3 py-1 bg-green-600 text-white rounded text-sm hover:bg-green-700"
                          >
                            <CheckCircle className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleRejectClaim(claim._id)}
                            className="px-3 py-1 bg-red-600 text-white rounded text-sm hover:bg-red-700"
                          >
                            <XCircle className="w-4 h-4" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}

export default AdminPanel
