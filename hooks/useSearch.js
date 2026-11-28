// SkillUp AI - Custom Search Hook
import { useState, useMemo } from 'react';

/**
 * Custom hook for filtering data based on search query
 * @param {Array} data - Array of items to search through
 * @param {string} searchKey - The key/field to search in each item
 * @returns {Object} - { query, setQuery, filteredData }
 */
export const useSearch = (data, searchKey = 'title') => {
  const [query, setQuery] = useState('');

  const filteredData = useMemo(() => {
    if (!query.trim()) return data;
    
    const lowerQuery = query.toLowerCase().trim();
    return data.filter((item) => {
      // Search in the primary key
      if (item[searchKey]?.toLowerCase().includes(lowerQuery)) return true;
      
      // Also search in description if it exists
      if (item.description?.toLowerCase().includes(lowerQuery)) return true;
      
      // Also search in category if it exists
      if (item.category?.toLowerCase().includes(lowerQuery)) return true;
      
      return false;
    });
  }, [data, query, searchKey]);

  return { query, setQuery, filteredData };
};
