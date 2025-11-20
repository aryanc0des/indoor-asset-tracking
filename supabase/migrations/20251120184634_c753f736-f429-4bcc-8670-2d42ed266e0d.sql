-- Create distance_readings table for real-time IoT data
CREATE TABLE public.distance_readings (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  anchor TEXT NOT NULL,
  tag TEXT NOT NULL,
  distance NUMERIC(10, 2) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.distance_readings ENABLE ROW LEVEL SECURITY;

-- Allow authenticated users to read all distance readings
CREATE POLICY "Authenticated users can view distance readings"
ON public.distance_readings
FOR SELECT
TO authenticated
USING (true);

-- Allow public access to insert distance readings (for ESP32)
CREATE POLICY "Public can insert distance readings"
ON public.distance_readings
FOR INSERT
TO anon
WITH CHECK (true);

-- Enable realtime for distance_readings table
ALTER TABLE public.distance_readings REPLICA IDENTITY FULL;
ALTER PUBLICATION supabase_realtime ADD TABLE public.distance_readings;

-- Create index for better query performance
CREATE INDEX idx_distance_readings_created_at ON public.distance_readings(created_at DESC);