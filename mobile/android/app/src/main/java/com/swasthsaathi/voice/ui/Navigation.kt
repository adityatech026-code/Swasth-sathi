package com.swasthsaathi.voice.ui

import androidx.compose.runtime.*
import androidx.compose.material3.*

@Composable
fun SwasthSaathiNavHost() {
    var selectedTab by remember { mutableStateOf(0) }

    Scaffold(
        bottomBar = {
            NavigationBar {
                NavigationBarItem(
                    selected = selectedTab == 0,
                    onClick = { selectedTab = 0 },
                    label = { Text("Voice") },
                    icon = {}
                )
                NavigationBarItem(
                    selected = selectedTab == 1,
                    onClick = { selectedTab = 1 },
                    label = { Text("Notebook") },
                    icon = {}
                )
            }
        }
    ) { _ ->
        when (selectedTab) {
            0 -> VoiceAssistantScreen()
            else -> HealthNotebookScreen()
        }
    }
}
