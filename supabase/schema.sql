-- Enable RLS
ALTER DATABASE postgres SET "app.jwt_secret" TO 'your-jwt-secret';

-- Properties table
CREATE TABLE properties (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) NOT NULL,
    address TEXT,
    price INTEGER,
    sqft INTEGER,
    lot TEXT,
    beds INTEGER,
    baths INTEGER,
    electrical_capacity TEXT,
    roof_age TEXT,
    hvac_age TEXT,
    horizontal_cracks BOOLEAN DEFAULT FALSE,
    vertical_cracks BOOLEAN DEFAULT FALSE,
    floors_level BOOLEAN DEFAULT TRUE,
    ceiling_stains BOOLEAN DEFAULT FALSE,
    wall_stains BOOLEAN DEFAULT FALSE,
    doors_stick BOOLEAN DEFAULT FALSE,
    windows_condition TEXT,
    foundation_water BOOLEAN DEFAULT FALSE,
    foundation_type TEXT,
    neighborhood_rating INTEGER,
    noise_level TEXT,
    commute_time TEXT,
    notes TEXT,
    gut_feeling TEXT,
    score INTEGER DEFAULT 50,
    photos TEXT[],
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- User configs table
CREATE TABLE user_configs (
    user_id UUID REFERENCES auth.users(id) PRIMARY KEY,
    config JSONB DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE properties ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_configs ENABLE ROW LEVEL SECURITY;

-- Policies
CREATE POLICY "Users can only access own properties"
    ON properties
    FOR ALL
    USING (auth.uid() = user_id);

CREATE POLICY "Users can only access own config"
    ON user_configs
    FOR ALL
    USING (auth.uid() = user_id);

-- Indexes
CREATE INDEX idx_properties_user_id ON properties(user_id);
CREATE INDEX idx_properties_score ON properties(score);
