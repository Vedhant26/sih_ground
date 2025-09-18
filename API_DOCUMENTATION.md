# Groundwater Monitoring System - API Documentation

## Base URL
```
https://api.groundwater-monitoring.gov.in/v1
```

## Authentication
All API requests require authentication using Bearer tokens:
```
Authorization: Bearer <your-api-key>
```

## Endpoints

### 1. Groundwater Status Overview

#### GET `/groundwater/overview`
Get overview of groundwater status across regions

**Response:**
```json
{
  "status": "success",
  "data": {
    "timestamp": "2024-01-15T10:30:00Z",
    "total_monitoring_wells": 15342,
    "alerts_count": {
      "critical": 45,
      "overexploited": 123,
      "semicritical": 287,
      "safe": 14887
    },
    "regions_summary": [
      {
        "region_id": "RJ001",
        "region_name": "Rajasthan",
        "status": "critical",
        "water_level": 45.2,
        "trend": "declining",
        "last_updated": "2024-01-15T09:00:00Z"
      }
    ],
    "national_average": {
      "water_level": 67.8,
      "trend": "stable",
      "seasonal_variation": 12.3
    }
  }
}
```

### 2. Regional Groundwater Data

#### GET `/groundwater/region/{region_id}`
Get detailed groundwater data for a specific region

**Parameters:**
- `region_id`: Region identifier (e.g., "RJ001")
- `timeframe`: Optional - "24h", "7d", "30d", "1y" (default: "30d")

**Response:**
```json
{
  "status": "success",
  "data": {
    "region_info": {
      "region_id": "RJ001",
      "region_name": "Rajasthan - Jaipur District",
      "coordinates": {
        "lat": 26.9124,
        "lng": 75.7873
      },
      "area_sq_km": 11152
    },
    "current_status": {
      "status": "semicritical",
      "water_level": 45.2,
      "water_level_unit": "meters below ground level",
      "quality_index": 7.8,
      "trend": "declining",
      "last_rainfall": "2024-01-10T14:30:00Z",
      "rainfall_amount": 12.5
    },
    "monitoring_wells": [
      {
        "well_id": "RJ001-W001",
        "coordinates": {
          "lat": 26.9124,
          "lng": 75.7873
        },
        "current_level": 42.1,
        "status": "semicritical",
        "last_reading": "2024-01-15T08:00:00Z"
      }
    ],
    "historical_data": [
      {
        "timestamp": "2024-01-01T00:00:00Z",
        "water_level": 47.8,
        "quality_index": 8.1
      }
    ],
    "alerts": [
      {
        "alert_id": "ALT001",
        "type": "water_level_decline",
        "severity": "medium",
        "message": "Water level declined by 15% in the last 30 days",
        "timestamp": "2024-01-14T12:00:00Z"
      }
    ]
  }
}
```

### 3. Farmer Recommendations

#### GET `/farmer/recommendations/{location}`
Get personalized recommendations for farmers

**Parameters:**
- `location`: GPS coordinates or area code
- `crop_type`: Optional - current crop type
- `farm_size`: Optional - farm size in acres

**Response:**
```json
{
  "status": "success",
  "data": {
    "location_info": {
      "area_name": "Jaipur District, Village Sanganer",
      "coordinates": {
        "lat": 26.8467,
        "lng": 75.7873
      },
      "groundwater_zone": "semicritical"
    },
    "current_alert": {
      "level": "warning",
      "message": "The water level in your area is in the Semicritical zone. Please avoid water-intensive crops this season.",
      "color": "orange"
    },
    "irrigation_guidance": {
      "recommended_hours_per_week": 18,
      "current_week_usage": 12,
      "remaining_hours": 6,
      "next_irrigation_window": "2024-01-16T06:00:00Z",
      "efficiency_tips": [
        "Use drip irrigation to reduce water consumption by 40%",
        "Irrigate early morning or evening to minimize evaporation",
        "Consider mulching to retain soil moisture"
      ]
    },
    "crop_recommendations": [
      {
        "crop_name": "Pearl Millet (Bajra)",
        "water_requirement": "low",
        "expected_yield": "15-20 quintals/acre",
        "profit_margin": "high",
        "season_suitability": "excellent",
        "reasons": [
          "Drought resistant crop suitable for low water availability",
          "High market demand and good price stability",
          "Suitable for current soil and climate conditions"
        ]
      },
      {
        "crop_name": "Chickpea (Chana)",
        "water_requirement": "medium",
        "expected_yield": "8-12 quintals/acre",
        "profit_margin": "medium",
        "season_suitability": "good",
        "reasons": [
          "Nitrogen-fixing crop that improves soil health",
          "Moderate water requirement fits current availability"
        ]
      }
    ],
    "water_conservation_schemes": [
      {
        "scheme_name": "Pradhan Mantri Krishi Sinchayee Yojana",
        "eligible": true,
        "subsidy_percentage": 75,
        "max_amount": 50000,
        "application_deadline": "2024-03-31",
        "contact_info": {
          "office": "District Agriculture Office, Jaipur",
          "phone": "+91-141-2234567"
        }
      }
    ],
    "kvk_contact": {
      "center_name": "Krishi Vigyan Kendra, Jaipur",
      "address": "SKRAU Campus, Bikaner Road, Jaipur",
      "phone": "+91-141-2345678",
      "expert_available": true,
      "next_field_visit": "2024-01-18T10:00:00Z"
    }
  }
}
```

### 4. Real-time Alerts

#### GET `/alerts/active`
Get all active alerts for the user's jurisdiction

**Response:**
```json
{
  "status": "success",
  "data": {
    "total_alerts": 23,
    "critical_alerts": 3,
    "alerts": [
      {
        "alert_id": "ALT001",
        "region": "Gujarat - Kutch District",
        "type": "critical_depletion",
        "severity": "critical",
        "message": "Groundwater level has dropped below critical threshold",
        "timestamp": "2024-01-15T08:30:00Z",
        "affected_area_sq_km": 450,
        "affected_population": 125000,
        "recommended_actions": [
          "Implement immediate water usage restrictions",
          "Deploy emergency water tankers",
          "Activate rainwater harvesting programs"
        ],
        "coordinates": {
          "lat": 23.7337,
          "lng": 68.7479
        }
      }
    ]
  }
}
```

### 5. Atal Bhujal Yojana Integration

#### GET `/schemes/atal-bhujal/{state_code}`
Get Atal Bhujal Yojana data for scheme integration

**Response:**
```json
{
  "status": "success",
  "data": {
    "state_info": {
      "state_code": "RJ",
      "state_name": "Rajasthan",
      "program_status": "active",
      "participating_districts": 15
    },
    "performance_metrics": {
      "water_level_improvement": {
        "target": 10,
        "achieved": 7.2,
        "percentage": 72
      },
      "water_harvesting_structures": {
        "target": 500,
        "completed": 342,
        "percentage": 68.4
      },
      "micro_irrigation_coverage": {
        "target_hectares": 50000,
        "achieved_hectares": 35600,
        "percentage": 71.2
      }
    },
    "fund_utilization": {
      "total_allocated": 245000000,
      "utilized": 176400000,
      "percentage": 72,
      "remaining": 68600000
    },
    "priority_interventions": [
      {
        "intervention_type": "demand_side_management",
        "target_blocks": ["Jaipur Rural", "Dausa", "Alwar"],
        "funding_allocated": 50000000,
        "expected_impact": "15% reduction in groundwater extraction"
      }
    ]
  }
}
```

## WebSocket Endpoints

### Real-time Updates
```
ws://api.groundwater-monitoring.gov.in/v1/ws/realtime
```

**Message Format:**
```json
{
  "type": "water_level_update",
  "region_id": "RJ001",
  "timestamp": "2024-01-15T10:30:00Z",
  "data": {
    "water_level": 45.1,
    "change": -0.1,
    "status": "semicritical"
  }
}
```

## Error Responses

All endpoints return errors in this format:
```json
{
  "status": "error",
  "error": {
    "code": "INVALID_REGION",
    "message": "The specified region ID does not exist",
    "details": "Region ID 'XY999' is not found in the database"
  }
}
```

## Rate Limits
- Authentication required for all endpoints
- Rate limit: 1000 requests per hour per API key
- WebSocket connections: Maximum 5 concurrent connections per API key

## Status Codes
- `200` - Success
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `429` - Rate Limited
- `500` - Internal Server Error