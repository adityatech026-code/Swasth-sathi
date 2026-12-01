import SwiftUI

struct MainTabView: View {
    var body: some View {
        TabView {
            VoiceAssistantView()
                .tabItem {
                    Label("Voice", systemImage: "mic.fill")
                }

            HealthNotebookView()
                .tabItem {
                    Label("Notebook", systemImage: "book.closed.fill")
                }
        }
        .tint(Color(red: 0.02, green: 0.31, blue: 0.23))
    }
}
