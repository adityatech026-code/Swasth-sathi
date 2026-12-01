package com.swasthsaathi.voice.storage

/**
 * Local storage interface for encrypted offline-first health records on Android.
 */
interface LocalHealthStorage {
    suspend fun saveRecord(id: String, encryptedJson: String)
    suspend fun getAllRecords(): List<String>
    suspend fun clearAll()
}
