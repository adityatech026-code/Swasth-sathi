import Foundation

protocol ApiServiceProtocol {
    func analyzeSymptoms(text: String, language: String) async throws -> Data
    func fetchHealthRecords() async throws -> Data
}

final class ApiService: ApiServiceProtocol {
    private let baseURL = URL(string: "http://localhost:4000/api")!

    func analyzeSymptoms(text: String, language: String) async throws -> Data {
        var request = URLRequest(url: baseURL.appendingPathComponent("symptoms/analyze"))
        request.httpMethod = "POST"
        request.setValue("application/json", forHTTPHeaderField: "Content-Type")
        request.httpBody = try JSONSerialization.data(withJSONObject: ["text": text, "language": language])
        let (data, _) = try await URLSession.shared.data(for: request)
        return data
    }

    func fetchHealthRecords() async throws -> Data {
        let (data, _) = try await URLSession.shared.data(from: baseURL.appendingPathComponent("health-records"))
        return data
    }
}
