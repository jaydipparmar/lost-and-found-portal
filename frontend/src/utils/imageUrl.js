// Utility function to get full image URL
export const getImageUrl = (imagePath) => {
  if (!imagePath) return null
  const baseUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000'
  return `${baseUrl}${imagePath}`
}
