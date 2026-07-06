import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({

    // Header styles
  header: { height: 60, backgroundColor: '#FFFFFF', borderBottomWidth: 1, borderBottomColor: '#F3F4F6', flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16 },
  headerTitle: { fontSize: 18, fontWeight: '700', color: '#111827', flex: 1 },
  actionHeaderBtn: { backgroundColor: '#4F46E5', paddingHorizontal: 14, paddingVertical: 8, borderRadius: 6 },
  actionBtnText: { color: '#FFFFFF', fontWeight: '600', fontSize: 13 },
  backButton: { marginRight: 12, paddingVertical: 6, paddingHorizontal: 10, backgroundColor: '#F3F4F6', borderRadius: 6 },
  backButtonText: { color: '#4B5563', fontWeight: '500' },

  // pdf canvas viewer styles
  viewerContainer: { flex: 1 },
  pdfViewer: { flex: 1, backgroundColor: '#F3F4F6' },

  // pdf list item styles
   fileItem: { backgroundColor: '#FFFFFF', padding: 14, borderRadius: 10, flexDirection: 'row', alignItems: 'center', marginBottom: 12, borderWidth: 1, borderColor: '#F3F4F6' },
  iconContainer: { width: 42, height: 42, borderRadius: 8, backgroundColor: '#FEE2E2', justifyContent: 'center', alignItems: 'center', marginRight: 14 },
  pdfIcon: { fontSize: 22 },
  fileDetails: { flex: 1 },
  fileName: { fontSize: 14, fontWeight: '600', color: '#1F2937', marginBottom: 2 },
  fileSize: { fontSize: 12, color: '#9CA3AF' },

  // search bar styles
   searchBarContainer: { paddingHorizontal: 16, paddingVertical: 12, backgroundColor: '#FFFFFF', borderBottomWidth: 1, borderBottomColor: '#E5E7EB', flexDirection: 'row', alignItems: 'center' },
  searchInput: { flex: 1, height: 40, backgroundColor: '#F3F4F6', borderRadius: 8, paddingHorizontal: 12, fontSize: 14, color: '#1F2937' },
  clearButtonAndroid: { position: 'absolute', right: 28, padding: 4 },
  clearTextAndroid: { color: '#9CA3AF', fontSize: 14, fontWeight: '600' },
});