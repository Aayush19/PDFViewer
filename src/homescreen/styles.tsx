import { StyleSheet } from "react-native";

export const styles  = StyleSheet.create({
 flexContainer: { flex: 1 },
  container: { flex: 1, backgroundColor: '#F9FAFB' },
  centerContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 40 },
  loaderText: { marginTop: 12, fontSize: 14, color: '#4B5563', fontWeight: '500' },
  listContainer: { padding: 16 },
  emptyText: { textAlign: 'center', color: '#6B7280', fontSize: 14, marginBottom: 16 },
  refreshButton: { backgroundColor: '#4F46E5', paddingVertical: 12, paddingHorizontal: 24, borderRadius: 8 },
  refreshButtonText: { color: '#FFFFFF', fontWeight: '600' },
})