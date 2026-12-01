package com.swasthsaathi.voice.network

data class SymptomAnalyzeRequest(
    val text: String,
    val language: String = "hi"
)

data class SymptomAnalyzeResponse(
    val success: Boolean,
    val assistantReply: String
)

/**
 * API service interface matching the Swasth Saathi Express backend.
 */
interface ApiService {
    suspend fun analyzeSymptoms(request: SymptomAnalyzeRequest): SymptomAnalyzeResponse
    suspend fun getHealthRecords(): List<Map<String, Any>>
}
