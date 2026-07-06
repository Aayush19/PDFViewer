import { StyleSheet } from 'react-native';
import { colors } from '../utils/colors';

export const styles = StyleSheet.create({
  // Header styles
  header: {
    height: 60,
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.titanium_White,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.ebony,
    flex: 1,
  },
  actionHeaderBtn: {
    backgroundColor: colors.indigo,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 6,
  },
  actionBtnText: { color: colors.white, fontWeight: '600', fontSize: 13 },
  backButton: {
    marginRight: 12,
    paddingVertical: 6,
    paddingHorizontal: 10,
    backgroundColor: colors.titanium_White,
    borderRadius: 6,
  },
  backButtonText: { color: colors.slate, fontWeight: '500' },

  // pdf canvas viewer styles
  viewerContainer: { flex: 1 },
  pdfViewer: { flex: 1, backgroundColor: colors.titanium_White },

  // pdf list item styles
  fileItem: {
    backgroundColor: colors.white,
    padding: 14,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    borderWidth: 1,
    borderColor: colors.titanium_White,
  },
  iconContainer: {
    width: 42,
    height: 42,
    borderRadius: 8,
    backgroundColor: colors.light_rose,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  pdfIcon: { fontSize: 22 },
  fileDetails: { flex: 1 },
  fileName: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.blue,
    marginBottom: 2,
  },
  fileSize: { fontSize: 12, color: colors.gray400 },

  // search bar styles
  searchBarContainer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray200,
    flexDirection: 'row',
    alignItems: 'center',
  },
  searchInput: {
    flex: 1,
    height: 40,
    backgroundColor: colors.titanium_White,
    borderRadius: 8,
    paddingHorizontal: 12,
    fontSize: 14,
    color: colors.blue,
  },
  clearButtonAndroid: { position: 'absolute', right: 28, padding: 4 },
  clearTextAndroid: { color: colors.gray400, fontSize: 14, fontWeight: '600' },
});
