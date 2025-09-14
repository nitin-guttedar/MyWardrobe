import { StyleSheet, Text, TouchableOpacity } from "react-native";

export default function TabButton({ title, isActive, onPress }) {
  return (
    <TouchableOpacity
      style={[styles.tabButton, isActive && styles.tabButtonActive]}
      onPress={onPress}
    >
      <Text
        style={[styles.tabButtonText, isActive && styles.tabButtonTextActive]}
      >
        {title}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  tabButton: {
    flex: 1,
    paddingVertical: 10,
    alignItems: "center",
    borderRadius: 20,
  },
  tabButtonActive: {
    backgroundColor: "#FFFFFF",
  },
  tabButtonText: {
    color: "#8A8A8A",
    fontSize: 14,
    fontWeight: "500",
  },
  tabButtonTextActive: {
    color: "#333",
    fontWeight: "600",
  },
});
