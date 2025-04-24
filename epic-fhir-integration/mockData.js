/**
 * Mock data for Epic FHIR API Integration
 * 
 * This file provides mock appointment data for development and testing
 * when real Epic FHIR API credentials are not available.
 */

// Using ES modules
export { getAllAppointments, getAppointmentById, getAuthResponse };

// Mock appointment data in FHIR STU3 format
const mockAppointments = [
  {
    "resourceType": "Appointment",
    "id": "appointment-123",
    "status": "booked",
    "serviceCategory": [
      {
        "coding": [
          {
            "system": "http://terminology.hl7.org/CodeSystem/service-category",
            "code": "17",
            "display": "General Practice"
          }
        ]
      }
    ],
    "specialty": [
      {
        "coding": [
          {
            "system": "http://snomed.info/sct",
            "code": "394814009",
            "display": "General practice"
          }
        ]
      }
    ],
    "appointmentType": {
      "coding": [
        {
          "system": "http://terminology.hl7.org/CodeSystem/v2-0276",
          "code": "ROUTINE",
          "display": "Routine appointment"
        }
      ]
    },
    "priority": 5,
    "description": "Annual physical examination",
    "start": "2025-05-05T09:00:00Z",
    "end": "2025-05-05T09:30:00Z",
    "created": "2025-04-23T12:00:00Z",
    "comment": "Patient requested Dr. Smith specifically",
    "participant": [
      {
        "actor": {
          "reference": "Patient/patient-456",
          "display": "Jane Doe"
        },
        "required": "required",
        "status": "accepted"
      },
      {
        "actor": {
          "reference": "Practitioner/practitioner-789",
          "display": "Dr. Sarah Smith"
        },
        "required": "required",
        "status": "accepted"
      },
      {
        "actor": {
          "reference": "Location/location-321",
          "display": "Main Clinic"
        },
        "required": "required",
        "status": "accepted"
      }
    ]
  },
  {
    "resourceType": "Appointment",
    "id": "appointment-124",
    "status": "booked",
    "serviceCategory": [
      {
        "coding": [
          {
            "system": "http://terminology.hl7.org/CodeSystem/service-category",
            "code": "124",
            "display": "Neurology"
          }
        ]
      }
    ],
    "specialty": [
      {
        "coding": [
          {
            "system": "http://snomed.info/sct",
            "code": "394591006",
            "display": "Neurology"
          }
        ]
      }
    ],
    "appointmentType": {
      "coding": [
        {
          "system": "http://terminology.hl7.org/CodeSystem/v2-0276",
          "code": "FOLLOWUP",
          "display": "Follow-up visit"
        }
      ]
    },
    "priority": 3,
    "description": "Follow-up neurological assessment",
    "start": "2025-05-12T13:30:00Z",
    "end": "2025-05-12T14:15:00Z",
    "created": "2025-04-20T14:22:00Z",
    "comment": "Patient should bring previous test results",
    "participant": [
      {
        "actor": {
          "reference": "Patient/patient-456",
          "display": "Jane Doe"
        },
        "required": "required",
        "status": "accepted"
      },
      {
        "actor": {
          "reference": "Practitioner/practitioner-790",
          "display": "Dr. Michael Chen"
        },
        "required": "required",
        "status": "accepted"
      },
      {
        "actor": {
          "reference": "Location/location-322",
          "display": "Neurology Clinic"
        },
        "required": "required",
        "status": "accepted"
      }
    ]
  },
  {
    "resourceType": "Appointment",
    "id": "appointment-125",
    "status": "booked",
    "serviceCategory": [
      {
        "coding": [
          {
            "system": "http://terminology.hl7.org/CodeSystem/service-category",
            "code": "359",
            "display": "Cardiology"
          }
        ]
      }
    ],
    "specialty": [
      {
        "coding": [
          {
            "system": "http://snomed.info/sct",
            "code": "394579002",
            "display": "Cardiology"
          }
        ]
      }
    ],
    "appointmentType": {
      "coding": [
        {
          "system": "http://terminology.hl7.org/CodeSystem/v2-0276",
          "code": "CHECKUP",
          "display": "Checkup"
        }
      ]
    },
    "priority": 4,
    "description": "Regular cardiac checkup",
    "start": "2025-05-18T10:00:00Z",
    "end": "2025-05-18T10:45:00Z",
    "created": "2025-04-22T09:15:00Z",
    "comment": "EKG needs to be taken before appointment",
    "participant": [
      {
        "actor": {
          "reference": "Patient/patient-456",
          "display": "Jane Doe"
        },
        "required": "required",
        "status": "accepted"
      },
      {
        "actor": {
          "reference": "Practitioner/practitioner-791",
          "display": "Dr. Robert Johnson"
        },
        "required": "required",
        "status": "accepted"
      },
      {
        "actor": {
          "reference": "Location/location-323",
          "display": "Cardiology Department"
        },
        "required": "required",
        "status": "accepted"
      }
    ]
  }
];

// Mock bundle response for searching appointments
const mockAppointmentBundle = {
  "resourceType": "Bundle",
  "id": "bundle-appointment-search",
  "type": "searchset",
  "total": 3,
  "link": [
    {
      "relation": "self",
      "url": "https://fhir.epic.com/interconnect-fhir-oauth/api/FHIR/STU3/Appointment?_count=10&_sort=-date"
    }
  ],
  "entry": mockAppointments.map(appointment => ({
    "fullUrl": `https://fhir.epic.com/interconnect-fhir-oauth/api/FHIR/STU3/Appointment/${appointment.id}`,
    "resource": appointment,
    "search": {
      "mode": "match"
    }
  }))
};

// Define functions for export
function getAllAppointments() {
  return mockAppointmentBundle;
}

function getAppointmentById(id) {
  const appointment = mockAppointments.find(appt => appt.id === id);
  return appointment || null;
}

function getAuthResponse() {
  return {
    "access_token": "mock_access_token_for_development",
    "token_type": "bearer",
    "expires_in": 3600,
    "scope": "Appointment.Read",
    "state": Date.now().toString(),
    "issued_at": new Date().toISOString()
  };
}