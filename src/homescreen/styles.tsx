import { StyleSheet } from 'react-native';
import { colors } from '../utils/colors';

export const styles = StyleSheet.create({
  flexContainer: { flex: 1 },
  container: { flex: 1, backgroundColor: colors.gray50 },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  loaderText: {
    marginTop: 12,
    fontSize: 14,
    color: colors.slate,
    fontWeight: '500',
  },
  listContainer: { padding: 16 },
  emptyText: {
    textAlign: 'center',
    color: colors.slate500,
    fontSize: 14,
    marginBottom: 16,
  },
  refreshButton: {
    backgroundColor: colors.indigo,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  refreshButtonText: { color: colors.white, fontWeight: '600' },
});
