package com.swasthsaathi.voice

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import com.swasthsaathi.voice.ui.SwasthSaathiNavHost

/**
 * Starter entry point for Swasth Saathi Voice Android app.
 */
class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            SwasthSaathiNavHost()
        }
    }
}
