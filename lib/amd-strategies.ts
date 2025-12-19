/**
 * AMD Strategy Factory
 * Creates appropriate AMD detector based on selected strategy
 */

import type { AMDStrategy } from "./twilio";

export interface AMDResult {
  result: "human" | "machine" | "unknown";
  confidence: number;
  detectionTime: number;
  metadata?: Record<string, any>;
}

export interface AMDDetector {
  processStream(audioBuffer: Buffer): Promise<AMDResult>;
  processCallback(data: any): Promise<AMDResult>;
}

/**
 * Twilio Native AMD Detector
 */
export class TwilioNativeAMD implements AMDDetector {
  async processCallback(data: {
    AnsweringMachineDetectionStatus?: string;
    CallStatus?: string;
  }): Promise<AMDResult> {
    const status = data.AnsweringMachineDetectionStatus;
    const startTime = Date.now();

    let result: "human" | "machine" | "unknown" = "unknown";
    let confidence = 0.5;

    if (status === "human") {
      result = "human";
      confidence = 0.85;
    } else if (status === "machine_start" || status === "machine_end_beep") {
      result = "machine";
      confidence = 0.90;
    }

    return {
      result,
      confidence,
      detectionTime: Date.now() - startTime,
      metadata: { twilioStatus: status },
    };
  }

  async processStream(_audioBuffer: Buffer): Promise<AMDResult> {
    // Twilio native handles via callback, not streaming
    return {
      result: "unknown",
      confidence: 0,
      detectionTime: 0,
    };
  }
}

/**
 * Jambonz AMD Detector
 */
export class JambonzAMD implements AMDDetector {
  async processCallback(data: {
    amd_result?: string;
    amd_confidence?: number;
  }): Promise<AMDResult> {
    const startTime = Date.now();
    const result = data.amd_result === "human" ? "human" : data.amd_result === "machine" ? "machine" : "unknown";
    const confidence = data.amd_confidence || 0.5;

    return {
      result,
      confidence,
      detectionTime: Date.now() - startTime,
      metadata: { jambonz: data },
    };
  }

  async processStream(_audioBuffer: Buffer): Promise<AMDResult> {
    return {
      result: "unknown",
      confidence: 0,
      detectionTime: 0,
    };
  }
}

/**
 * Hugging Face Model Detector
 */
export class HuggingFaceAMD implements AMDDetector {
  private serviceUrl: string;

  constructor() {
    this.serviceUrl = process.env.PYTHON_ML_SERVICE_URL || "http://localhost:8000";
  }

  async processStream(audioBuffer: Buffer): Promise<AMDResult> {
    const startTime = Date.now();

    try {
      const formData = new FormData();
      const blob = new Blob([new Uint8Array(audioBuffer)], { type: "audio/wav" });
      formData.append("audio", blob, "audio.wav");

      const response = await fetch(`${this.serviceUrl}/predict`, {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      const result = data.label === "human" ? "human" : data.label === "voicemail" ? "machine" : "unknown";

      return {
        result,
        confidence: data.confidence || 0.5,
        detectionTime: Date.now() - startTime,
        metadata: { huggingface: data },
      };
    } catch (error) {
      console.error("HuggingFace AMD error:", error);
      return {
        result: "unknown",
        confidence: 0,
        detectionTime: Date.now() - startTime,
        metadata: { error: String(error) },
      };
    }
  }

  async processCallback(_data: any): Promise<AMDResult> {
    return {
      result: "unknown",
      confidence: 0,
      detectionTime: 0,
    };
  }
}

/**
 * Gemini Flash Real-Time AMD Detector
 */
export class GeminiAMD implements AMDDetector {
  private apiKey: string;

  constructor() {
    this.apiKey = process.env.GEMINI_API_KEY || "";
  }

  async processStream(audioBuffer: Buffer): Promise<AMDResult> {
    const startTime = Date.now();

    if (!this.apiKey) {
      throw new Error("GEMINI_API_KEY is not set");
    }

    try {
      // Convert audio buffer to base64
      const base64Audio = audioBuffer.toString("base64");

      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-exp:generateContent?key=${this.apiKey}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            contents: [
              {
                parts: [
                  {
                    text: "Analyze this audio clip. Determine if a human answered the phone (saying 'hello' or similar greeting) or if it's an answering machine/voicemail. Respond with JSON: {\"label\": \"human\" or \"machine\", \"confidence\": 0.0-1.0, \"reason\": \"brief explanation\"}",
                  },
                  {
                    inlineData: {
                      mimeType: "audio/wav",
                      data: base64Audio,
                    },
                  },
                ],
              },
            ],
          }),
        }
      );

      if (!response.ok) {
        throw new Error(`Gemini API error: ${response.status}`);
      }

      const data = await response.json();
      const text = data.candidates?.[0]?.content?.parts?.[0]?.text || "";

      // Parse JSON response
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (!jsonMatch) {
        throw new Error("No JSON found in Gemini response");
      }

      const parsed = JSON.parse(jsonMatch[0]);
      const result = parsed.label === "human" ? "human" : parsed.label === "machine" ? "machine" : "unknown";

      return {
        result,
        confidence: parsed.confidence || 0.5,
        detectionTime: Date.now() - startTime,
        metadata: { gemini: parsed, rawResponse: text },
      };
    } catch (error) {
      console.error("Gemini AMD error:", error);
      return {
        result: "unknown",
        confidence: 0,
        detectionTime: Date.now() - startTime,
        metadata: { error: String(error) },
      };
    }
  }

  async processCallback(_data: any): Promise<AMDResult> {
    return {
      result: "unknown",
      confidence: 0,
      detectionTime: 0,
    };
  }
}

/**
 * Factory function to create AMD detector
 */
export function createAMDDetector(strategy: AMDStrategy): AMDDetector {
  switch (strategy) {
    case "twilio_native":
      return new TwilioNativeAMD();
    case "jambonz":
      return new JambonzAMD();
    case "huggingface":
      return new HuggingFaceAMD();
    case "gemini":
      return new GeminiAMD();
    default:
      throw new Error(`Unknown AMD strategy: ${strategy}`);
  }
}

