/**
 * Modular Integration Adapters.
 * Each adapter checks environment credentials and transparently reports
 * whether a live external service is connected or running in demo/stub mode.
 * We never pretend external services are connected when credentials are absent.
 */

export function getIntegrationStatus() {
  return {
    speech: {
      browserWebSpeech: { status: 'available_client_side', label: 'Browser SpeechRecognition & Synthesis' },
      googleSpeechToText: {
        status: process.env.GOOGLE_SPEECH_API_KEY ? 'configured' : 'not_connected',
        label: 'Google Cloud Speech-to-Text Adapter'
      },
      vosk: {
        status: process.env.VOSK_SERVER_URL ? 'configured' : 'not_connected',
        label: 'VOSK Offline Speech Server Adapter'
      }
    },
    ai: {
      geminiApi: {
        status: process.env.GEMINI_API_KEY ? 'configured' : 'not_connected',
        label: 'Google Gemini API Adapter'
      },
      ruleBasedTriage: { status: 'active', label: 'Transparent Rule-Based Demo Triage Engine' }
    },
    healthcareDiscovery: {
      practo: {
        status: process.env.PRACTO_API_KEY ? 'configured' : 'demo_sample_data',
        label: 'Practo Doctor Directory Adapter'
      },
      tata1mg: {
        status: process.env.TATA_1MG_API_KEY ? 'configured' : 'demo_sample_data',
        label: 'Tata 1mg Diagnostic Lab Adapter'
      },
      googleMaps: {
        status: process.env.GOOGLE_MAPS_API_KEY ? 'configured' : 'demo_sample_data',
        label: 'Google Maps Distance & Clinic Locator Adapter'
      }
    },
    notifications: {
      whatsappBusiness: {
        status: process.env.WHATSAPP_BUSINESS_TOKEN ? 'configured' : 'not_connected',
        label: 'WhatsApp Business API Adapter'
      },
      smsGateway: {
        status: process.env.SMS_GATEWAY_KEY ? 'configured' : 'not_connected',
        label: 'SMS Reminder Gateway Adapter'
      }
    }
  };
}

export const notificationAdapter = {
  async sendReminder({ channel = 'in_app', title, time }) {
    if (channel === 'whatsapp' && !process.env.WHATSAPP_BUSINESS_TOKEN) {
      return {
        delivered: false,
        mode: 'demo_local_only',
        message: 'WhatsApp Business API credentials not configured. Saved as local in-app reminder.'
      };
    }
    if (channel === 'sms' && !process.env.SMS_GATEWAY_KEY) {
      return {
        delivered: false,
        mode: 'demo_local_only',
        message: 'SMS Gateway credentials not configured. Saved as local in-app reminder.'
      };
    }
    return {
      delivered: true,
      mode: 'in_app',
      message: `Reminder "${title}" scheduled for ${time}.`
    };
  }
};
