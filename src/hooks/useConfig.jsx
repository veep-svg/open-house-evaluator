import React, { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { supabase } from '../utils/supabase'
import { useAuth } from './useAuth'

const ConfigContext = createContext(null)

const DEFAULT_CONFIG = {
  'horizontal-cracks': 'dealbreaker',
  'ceiling-stains': 'dealbreaker',
  'electrical-capacity': 'important',
  'roof-age': 'important',
  'hvac-age': 'important',
  'floors-level': 'important',
  'doors-stick': 'important',
  'neighborhood': 'important',
  'noise-level': 'minor',
  'foundation-water': 'important',
  'window-condition': 'minor',
  'commute-time': 'important',
}

export function ConfigProvider({ children }) {
  const [config, setConfig] = useState(DEFAULT_CONFIG)
  const [loading, setLoading] = useState(true)
  const { user } = useAuth()

  const fetchConfig = useCallback(async () => {
    if (!user) return

    const { data, error } = await supabase
      .from('user_configs')
      .select('config')
      .eq('user_id', user.id)
      .single()

    if (data?.config) {
      setConfig({ ...DEFAULT_CONFIG, ...data.config })
    }
    setLoading(false)
  }, [user])

  useEffect(() => {
    fetchConfig()
  }, [fetchConfig])

  const updateConfig = async (newConfig) => {
    const merged = { ...config, ...newConfig }
    setConfig(merged)

    if (user) {
      await supabase
        .from('user_configs')
        .upsert({
          user_id: user.id,
          config: merged,
          updated_at: new Date().toISOString()
        })
    }
  }

  const value = {
    config,
    loading,
    updateConfig,
    getPriority: (key) => config[key] || 'minor'
  }

  return (
    <ConfigContext.Provider value={value}>
      {children}
    </ConfigContext.Provider>
  )
}

export const useConfig = () => useContext(ConfigContext)
