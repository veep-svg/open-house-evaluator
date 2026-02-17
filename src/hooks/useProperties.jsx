import React, { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { supabase } from '../utils/supabase'
import { useAuth } from './useAuth'

const PropertiesContext = createContext(null)

export function PropertiesProvider({ children }) {
  const [properties, setProperties] = useState([])
  const [loading, setLoading] = useState(true)
  const { user } = useAuth()

  const fetchProperties = useCallback(async () => {
    if (!user) return
    
    setLoading(true)
    const { data, error } = await supabase
      .from('properties')
      .select('*')
      .order('created_at', { ascending: false })

    if (data) {
      setProperties(data)
    }
    setLoading(false)
  }, [user])

  useEffect(() => {
    fetchProperties()
  }, [fetchProperties])

  const addProperty = async (propertyData) => {
    const { data, error } = await supabase
      .from('properties')
      .insert([{ ...propertyData, user_id: user.id }])
      .select()

    if (data) {
      setProperties(prev => [data[0], ...prev])
    }
    return { data, error }
  }

  const updateProperty = async (id, updates) => {
    const { data, error } = await supabase
      .from('properties')
      .update(updates)
      .eq('id', id)
      .select()

    if (data) {
      setProperties(prev => 
        prev.map(p => p.id === id ? data[0] : p)
      )
    }
    return { data, error }
  }

  const deleteProperty = async (id) => {
    const { error } = await supabase
      .from('properties')
      .delete()
      .eq('id', id)

    if (!error) {
      setProperties(prev => prev.filter(p => p.id !== id))
    }
    return { error }
  }

  const getProperty = (id) => {
    return properties.find(p => p.id === id)
  }

  const value = {
    properties,
    loading,
    addProperty,
    updateProperty,
    deleteProperty,
    getProperty,
    refresh: fetchProperties
  }

  return (
    <PropertiesContext.Provider value={value}>
      {children}
    </PropertiesContext.Provider>
  )
}

export const useProperties = () => useContext(PropertiesContext)
