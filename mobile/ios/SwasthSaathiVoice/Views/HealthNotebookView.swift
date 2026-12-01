import SwiftUI

struct HealthNotebookView: View {
    var body: some View {
        VStack(spacing: 16) {
            Text("Personal Health Notebook")
                .font(.title2.bold())
            Text("Encrypted local health records placeholder (FileProtectionType.complete + Keychain).")
                .font(.subheadline)
                .foregroundColor(.secondary)
                .multilineTextAlignment(.center)
        }
        .padding()
    }
}
