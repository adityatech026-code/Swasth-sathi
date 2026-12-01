package com.swasthsaathi.voice.ui

import androidx.compose.foundation.layout.*
import androidx.compose.material3.*
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp

@Composable
fun HealthNotebookScreen() {
    Column(modifier = Modifier.fillMaxSize().padding(24.dp)) {
        Text("Personal Health Notebook", style = MaterialTheme.typography.headlineSmall)
        Spacer(modifier = Modifier.height(8.dp))
        Text("Encrypted local health records placeholder (Room + SQLCipher / EncryptedSharedPreferences).")
    }
}
