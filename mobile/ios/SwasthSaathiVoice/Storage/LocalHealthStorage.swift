import Foundation

protocol LocalHealthStorageProtocol {
    func saveEncrypted(recordId: String, data: Data) throws
    func loadAllRecords() throws -> [Data]
    func clearAll() throws
}
