import SwiftUI

struct VoiceAssistantView: View {
    var body: some View {
        VStack(spacing: 16) {
            Text("Swasth Saathi Voice")
                .font(.title2.bold())
            Text("Multilingual Voice Assistant placeholder (SFSpeechRecognizer + AVSpeechSynthesizer).")
                .font(.subheadline)
                .foregroundColor(.secondary)
                .multilineTextAlignment(.center)
        }
        .padding()
    }
}
