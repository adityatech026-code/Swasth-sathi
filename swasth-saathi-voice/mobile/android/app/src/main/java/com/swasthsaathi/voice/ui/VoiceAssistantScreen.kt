package com.swasthsaathi.voice.ui

import androidx.compose.foundation.layout.*
import androidx.compose.material3.*
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp

@Composable
fun VoiceAssistantScreen() {
    Column(modifier = Modifier.fillMaxSize().padding(24.dp)) {
        Text("Swasth Saathi Voice", style = MaterialTheme.typography.headlineSmall)
        Spacer(modifier = Modifier.height(8.dp))
        Text("Multilingual Voice Assistant placeholder (Android SpeechRecognizer / VOSK adapter).")
    }
}
