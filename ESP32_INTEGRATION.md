# Indoor Asset Tracking System - IoT Demo

A real-time IoT monitoring system for tracking distance between ESP32 BLE anchors and tags.

## 🚀 Features

- ✅ **Secure Authentication**: Doctor login system
- ✅ **Real-time Updates**: Live distance data via Lovable Cloud
- ✅ **Dashboard**: Clean, modern IoT monitoring interface
- ✅ **ESP32 Integration**: HTTP POST endpoint for sensor data
- ✅ **Modal UI**: Add Anchor/Tag interfaces (demo)

## 📋 Demo Credentials

**Email:** `doctor@example.com`  
**Password:** `doctor123`

## 🔌 ESP32 Integration

### Backend Endpoint

Your ESP32 should send distance readings to:

```
POST https://cillrdqcbzwwqbrnccmy.supabase.co/functions/v1/distance
Content-Type: application/json
```

### Request Format

```json
{
  "anchor": "A1",
  "tag": "T1",
  "distance": 1.42
}
```

### ESP32 Example Code (Arduino)

```cpp
#include <WiFi.h>
#include <HTTPClient.h>
#include <ArduinoJson.h>

const char* ssid = "YOUR_WIFI_SSID";
const char* password = "YOUR_WIFI_PASSWORD";
const char* serverUrl = "https://cillrdqcbzwwqbrnccmy.supabase.co/functions/v1/distance";

void setup() {
  Serial.begin(115200);
  WiFi.begin(ssid, password);
  
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }
  Serial.println("\nWiFi connected");
}

void sendDistance(String anchor, String tag, float distance) {
  if (WiFi.status() == WL_CONNECTED) {
    HTTPClient http;
    http.begin(serverUrl);
    http.addHeader("Content-Type", "application/json");
    
    // Create JSON payload
    StaticJsonDocument<200> doc;
    doc["anchor"] = anchor;
    doc["tag"] = tag;
    doc["distance"] = distance;
    
    String jsonString;
    serializeJson(doc, jsonString);
    
    // Send POST request
    int httpResponseCode = http.POST(jsonString);
    
    if (httpResponseCode > 0) {
      Serial.print("HTTP Response: ");
      Serial.println(httpResponseCode);
      String response = http.getString();
      Serial.println(response);
    } else {
      Serial.print("Error: ");
      Serial.println(httpResponseCode);
    }
    
    http.end();
  }
}

void loop() {
  // Replace with your actual distance measurement logic
  float measuredDistance = calculateDistance(); // Your BLE/UWB logic here
  
  sendDistance("A1", "T1", measuredDistance);
  delay(1000); // Send every 1 second
}
```

### Testing with curl

Test the endpoint from your terminal:

```bash
curl -X POST https://cillrdqcbzwwqbrnccmy.supabase.co/functions/v1/distance \
  -H "Content-Type: application/json" \
  -d '{
    "anchor": "A1",
    "tag": "T1",
    "distance": 2.35
  }'
```

### Testing with Python

```python
import requests
import time
import random

url = "https://cillrdqcbzwwqbrnccmy.supabase.co/functions/v1/distance"

while True:
    # Simulate distance readings
    distance = round(random.uniform(0.5, 5.0), 2)
    
    payload = {
        "anchor": "A1",
        "tag": "T1",
        "distance": distance
    }
    
    response = requests.post(url, json=payload)
    print(f"Sent: {distance}m - Status: {response.status_code}")
    
    time.sleep(1)
```

## 🏗️ Architecture

### Frontend
- **React + TypeScript**: Modern UI framework
- **Tailwind CSS**: Utility-first styling with custom design system
- **Shadcn/ui**: High-quality component library
- **Real-time Subscriptions**: Lovable Cloud realtime updates

### Backend (Lovable Cloud)
- **PostgreSQL Database**: Stores distance readings
- **Authentication**: Secure user management
- **Edge Functions**: Serverless `/distance` endpoint
- **Realtime**: WebSocket connections for live data

### Data Flow

```
ESP32 → POST /distance → Database → Realtime Channel → Dashboard
```

## 🎨 Design System

The app features a modern IoT aesthetic with:
- **Primary**: Cyan blue (#0EA5E9) - tech/IoT feel
- **Accent**: Electric blue (#0BC5EA)
- **Background**: Dark with subtle gradients
- **Effects**: Glow shadows, pulse animations on live data
- **Cards**: Glass morphism with gradient backgrounds

## 📱 Pages

### 1. Login (`/`)
- Doctor authentication
- Email/password form
- Demo credentials displayed

### 2. Dashboard (`/dashboard`)
- **Anchor Info Card**: Shows active anchor
- **Tag Info Card**: Shows tracked tag
- **Live Distance Display**: Real-time measurement with pulse animation
- **Action Buttons**: Add Anchor/Tag (UI demo)

## 🔒 Security

- **RLS Policies**: Row-level security on database tables
- **Authenticated Reads**: Only logged-in users can view data
- **Public Inserts**: ESP32 can post data without auth (IoT devices)
- **Auto-confirm Email**: Enabled for demo/testing

## 🚦 Getting Started

1. **Log in** using demo credentials
2. **Navigate to Dashboard**
3. **Send test data** using curl or Python script
4. **Watch live updates** appear in real-time!

## 📊 Database Schema

```sql
distance_readings (
  id: UUID PRIMARY KEY,
  anchor: TEXT,
  tag: TEXT,
  distance: NUMERIC(10,2),
  created_at: TIMESTAMP
)
```

## 🛠️ Development

The app is built on Lovable platform with automatic deployment. Changes to:
- **Frontend**: Require publish/update
- **Backend**: Deploy automatically

## 💡 Tips for Exam Demo

1. **Pre-test Connection**: Test ESP32 → Backend before demo
2. **Backup Data**: Use curl script to simulate ESP32 if hardware fails
3. **Demo Flow**:
   - Show login system
   - Explain dashboard components
   - Trigger ESP32 measurement
   - Show real-time update
   - Open Add Anchor/Tag modals
4. **Highlight**:
   - Real-time updates (< 1 second latency)
   - Clean, professional UI
   - Secure authentication
   - Scalable architecture

## 📖 Additional Resources

- Lovable Cloud: Managed backend infrastructure
- Real-time: WebSocket-based updates
- Edge Functions: Serverless API endpoints

---

**Built for IoT Exam Demo** | Real-time Indoor Asset Tracking