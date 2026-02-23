import { useContext } from 'react';
import { ApiContext } from '../api.context';
import { createShortUrl, getUrlById, getAnalytics } from '../services/url.api';

export const useAuth = () => {
  const context = useContext(ApiContext);

  if (!context) {
    throw new Error('useAuth must be used inside ApiProvider');
  }

  const { url, setUrl, loading, setLoading } = context;

  // 🔹 Create Short URL
  const handleCreateShortUrl = async (data) => {
    try {
      setLoading(true);
      const response = await createShortUrl(data);

      // ✅ Store only shortUrl
      setUrl(response.data.shortUrl);

      return response.data.shortUrl;
    } catch (error) {
      console.error('Error creating short URL:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  // 🔹 Get URL By ID
  const handleGetUrl = async (id) => {
    try {
      setLoading(true);
      const response = await getUrlById(id);
      setUrl(response.data);
      return response.data;
    } catch (error) {
      console.error('Error fetching URL:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  // 🔹 Get Analytics
  const handleGetAnalytics = async (id) => {
    try {
      setLoading(true);
      const response = await getAnalytics(id);
      return response.data;
    } catch (error) {
      console.error('Error fetching analytics:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  return {
    url,
    loading,
    handleCreateShortUrl,
    handleGetUrl,
    handleGetAnalytics,
  };
};
